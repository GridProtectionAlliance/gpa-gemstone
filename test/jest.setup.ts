import { TextEncoder } from 'util';

(global as any).PORT = 8085;
// react-router 7 needs TextEncoder, which jsdom does not provide
(global as any).TextEncoder = TextEncoder;