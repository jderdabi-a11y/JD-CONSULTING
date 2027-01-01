// El tucán. La parte de abajo del pico (.jaw) se mueve cuando habla.
export const tuki = (mood = '') => `<svg class="tuki ${mood}" viewBox="0 0 240 240" role="img" aria-label="Tuki, el tucán">
<path d="M70 196 46 236l34-10 14 14 12-40z" fill="#14264a"/>
<path d="M118 24c-46 0-78 36-78 88 0 62 30 104 74 104 42 0 68-34 68-84V88c0-40-26-64-64-64z" fill="#1d3461"/>
<path d="M52 128c-4 46 18 78 50 82-26-20-36-46-30-84z" fill="#14264a"/>
<path d="M126 48c-28 0-44 20-44 46 0 40 20 74 48 74 26 0 44-20 44-52V92c0-28-20-44-48-44z" fill="#fff"/>
<path d="M104 160c8 10 18 14 28 14 12 0 22-6 30-16-4 22-16 34-31 34-14 0-24-12-27-32z" fill="#ff4f38"/>
<g class="jaw"><path d="M150 112c26 4 48 8 66 20-16 12-44 14-66 4z" fill="#d9341f"/></g>
<path d="M146 78c34-14 78-4 84 44 1 8-4 12-10 8-18-12-44-16-74-16-10 0-14-30 0-36z" fill="#ff7a1a"/>
<path d="M152 78c24-8 50-4 64 16-20-8-42-8-66-2-6 0-4-12 2-14z" fill="#ffd34d"/>
<path d="M212 92c12 8 18 20 18 32 0 7-5 10-10 6-4-3-8-5-12-6 6-10 8-20 4-32z" fill="#14264a"/>
<circle cx="122" cy="88" r="19" fill="#22b8c9"/><circle class="eye" cx="125" cy="88" r="12" fill="#14264a"/><circle cx="129" cy="83" r="4" fill="#fff"/>
<path class="lid" d="M104 88c4-10 12-16 20-16s14 6 17 16z" fill="#1d3461"/>
<path d="M104 30c-4-12-14-16-22-14 6 4 8 10 8 18zM120 26c0-12-6-20-14-22 2 8 2 14 2 22z" fill="#1d3461"/>
<path d="M104 214v16m-10 0h20M136 212v18m-10 0h20" stroke="#ff7a1a" stroke-width="7" stroke-linecap="round"/></svg>`;
