import { readToken } from '@demo/tokens';

const tokens = new Map([['primary', '#336699']]);
const name = process.argv[2] ?? 'primary';
console.log(JSON.stringify(readToken(tokens, name)));
