import { createLcsc } from '../server/lcsc.js';

const lcsc = createLcsc();

function visitorOf(request) {
    const forwarded = String(request.headers['x-forwarded-for'] || '').split(',').map((one) => one.trim()).filter(Boolean);
    return forwarded[0] || request.socket?.remoteAddress || 'unknown';
}

export default function handler(request, response) {
    return lcsc(request, response, visitorOf(request));
}
