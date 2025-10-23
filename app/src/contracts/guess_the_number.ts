import * as Client from 'guess_the_number';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Standalone Network ; February 2017',
  contractId: 'CDOPBBC66BMNZLYS2QJDP6AJJVCCI434G36LZZZP3U542QZJKSPQRHFH',
  rpcUrl,
  allowHttp: true,
  publicKey: undefined,
});
