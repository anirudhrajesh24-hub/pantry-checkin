import { Food } from './Food.tsx';
import './GroceryBag.css';

/** A full paper bag, for the first page and Home. Only for looks. */
export function GroceryBag() {
  return (
    <svg className="grocery-bag" viewBox="0 0 400 430" aria-hidden="true">
      <path fill="#1c2a21" opacity="0.14" d="M48 414 370 404 384 422 40 428z" />
      <Food name="pasta" x="62" y="42" width="92" height="180" />
      <Food name="carrot" x="140" y="0" width="86" height="190" transform="rotate(7)" />
      <Food name="milk" x="204" y="38" width="120" height="184" />
      <Food name="bread" x="236" y="66" width="140" height="120" transform="rotate(4)" />
      <Food name="apple" x="126" y="98" width="100" height="120" />
      <path
        fill="#a9793f"
        d="M52 168 78 156 104 172 132 157 160 172 190 158 220 172 250 157 280 171 310 156 346 170 344 230 56 232z"
      />
      <path
        fill="#cf9d5f"
        d="M50 184 80 172 106 188 134 173 162 188 192 174 222 188 252 173 282 187 312 172 350 186 362 416 42 420z"
      />
      <path fill="#b98547" d="M312 172 350 186 362 416 322 417z" />
      <path fill="#14532d" d="M112 262 262 256 268 364 108 368z" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="19"
        strokeLinejoin="round"
        strokeLinecap="round"
        d="M150 314 180 342 232 284"
      />
    </svg>
  );
}
