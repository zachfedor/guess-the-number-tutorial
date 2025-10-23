import * as Client from 'fungible_token_interface_example';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Standalone Network ; February 2017',
  contractId: 'CCO7D5QHOGPU2CFTW2SJDY57AG7AKLUMT2GHRTTICLZHK3LENBFTXLTP',
  rpcUrl,
  allowHttp: true,
  publicKey: undefined,
});
