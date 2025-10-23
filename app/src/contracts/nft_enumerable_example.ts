import * as Client from 'nft_enumerable_example';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Standalone Network ; February 2017',
  contractId: 'CC7HNQNLRWEYY62YCGBHMCL6ZK35CH445MCH4ABAPFZSRZ2BDTTAPY57',
  rpcUrl,
  allowHttp: true,
  publicKey: undefined,
});
