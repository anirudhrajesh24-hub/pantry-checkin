import { describe, expect, test } from 'vitest';
import { findTwins, lastFourOfPhone, searchFamilies } from './search.ts';
import { makeFamily } from './testData.ts';

const families = [
  makeFamily('1001', { name: 'Rosa Núñez' }),
  makeFamily('1002', { name: "Dana O'Brien" }),
  makeFamily('1003', { name: 'Minh Đặng' }),
  makeFamily('1004', { name: 'Ana Garcia-Lopez' }),
  makeFamily('1005', { name: 'Garcia Wells' }),
  makeFamily('1006', { name: 'Abel Garcia', notComing: true }),
];
const find = (text: string) => searchFamilies(families, text).map((family) => family.id);

describe('finding a family by name', () => {
  test('ignores accents and capital letters', () => {
    expect(find('nunez')).toEqual(['1001']);
    expect(find('NÚÑ')).toEqual(['1001']);
    expect(find('dang')).toEqual(['1003']);
  });

  test('ignores apostrophes and dashes', () => {
    expect(find('obrien')).toEqual(['1002']);
    expect(find("o'brien")).toEqual(['1002']);
    expect(find('garcia-lopez')).toEqual(['1004']);
    expect(find('lopez')).toEqual(['1004']);
  });

  test('takes the first name too, in either order', () => {
    expect(find('nunez rosa')).toEqual(['1001']);
  });

  test('puts families not coming anymore last', () => {
    expect(find('garcia')).toEqual(['1004', '1005', '1006']);
  });

  test('finds nothing when nothing is typed', () => {
    expect(find('  ')).toEqual([]);
    expect(find('zzz')).toEqual([]);
  });
});

describe('finding a family by phone', () => {
  const withPhones = [
    makeFamily('1001', { phone: '(610) 555-0123' }),
    makeFamily('1002', { phone: '+1 610.555.0177' }),
    makeFamily('1003'),
  ];
  const findPhone = (text: string) =>
    searchFamilies(withPhones, text).map((family) => family.id);

  test('ignores dashes, spaces and the 1 in front', () => {
    expect(findPhone('6105550123')).toEqual(['1001']);
    expect(findPhone('610 555-0177')).toEqual(['1002']);
    expect(findPhone('1 (610) 555 0123')).toEqual(['1001']);
  });

  test('works with only the last 4 digits', () => {
    expect(findPhone('0177')).toEqual(['1002']);
  });

  test('waits for 3 digits', () => {
    expect(findPhone('61')).toEqual([]);
  });

  test('shares only the last 4 digits', () => {
    expect(withPhones.map(lastFourOfPhone)).toEqual(['0123', '0177', '']);
  });
});

describe('spotting a family that is already here', () => {
  const here = [
    makeFamily('1001', { name: 'Rosa Núñez', phone: '610-555-0123' }),
    makeFamily('1002', { name: 'Dana Wells' }),
  ];
  const twins = (name: string, phone = '') =>
    findTwins(here, name, phone).map((family) => family.id);

  test('by the same name, however it is typed', () => {
    expect(twins('nunez, rosa')).toEqual(['1001']);
    expect(twins('Rosa')).toEqual([]);
  });

  test('by the same phone, under another name', () => {
    expect(twins('Luis Vega', '(610) 555-0123')).toEqual(['1001']);
  });

  test('two families with no phone are not a match', () => {
    expect(twins('Luis Vega')).toEqual([]);
  });
});
