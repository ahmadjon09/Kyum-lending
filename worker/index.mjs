import {onRequestGet,onRequestPost} from '../functions/api/tani.js';

export default {
  fetch(request) {
    if (new URL(request.url).pathname !== '/api/tani') {
      return new Response(null, {status:404});
    }
    if (request.method === 'POST') return onRequestPost({request});
    if (request.method === 'GET') return onRequestGet({request});
    return new Response(null, {status:405,headers:{Allow:'GET, POST','Cache-Control':'no-store'}});
  },
};
