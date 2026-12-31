import { expect, test } from 'vitest';
import { guessColumns } from './importColumns.ts';

test('guesses common titles', () => {
  const titles = ['Family ID', 'Family Name', 'Adults', 'Children', 'Seniors', 'Phone #'];
  expect(guessColumns(titles)).toEqual({
    id: 0,
    name: 1,
    adults: 2,
    children: 3,
    seniors: 4,
    phone: 5,
  });
});

test('first and last names in their own columns', () => {
  const titles = ['Card number', 'First Name', 'Last Name', 'Household size', 'ZIP'];
  expect(guessColumns(titles)).toEqual({
    id: 0,
    firstName: 1,
    name: 2,
    people: 3,
    address: 4,
  });
});

test('titles written another way', () => {
  const titles = [
    'CLIENT_ID',
    'Name',
    'Kids',
    'Date joined',
    'Cell',
    'Language',
    'Notes',
  ];
  expect(guessColumns(titles)).toEqual({
    id: 0,
    name: 1,
    children: 2,
    joinedOn: 3,
    phone: 4,
    language: 5,
    notes: 6,
  });
});

test('titles that mean nothing to us are left for the person to match', () => {
  expect(guessColumns(['Column 1', 'Column 2', ''])).toEqual({});
});
