import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class XytechApi implements ICredentialType {
  name = 'xytechApi';
  displayName = 'Xytech API';
  properties: INodeProperties[] = [
    { displayName: 'Base URL', name: 'baseUrl', type: 'string', default: '', placeholder: 'https://xytech.example.com', required: true },
    { displayName: 'Username', name: 'username', type: 'string', default: '', required: true },
    { displayName: 'Password', name: 'password', type: 'string', typeOptions: { password: true }, default: '', required: true },
  ];
}
