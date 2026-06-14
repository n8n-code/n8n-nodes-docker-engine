import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DockerEngineApi implements ICredentialType {
        name = 'N8nDevDockerEngineApi';

        displayName = 'Docker Engine API';

        icon: Icon = { light: 'file:../nodes/DockerEngine/docker-engine.png', dark: 'file:../nodes/DockerEngine/docker-engine.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '/v1.33',
                        required: true,
                        placeholder: '/v1.33',
                        description: 'The base URL of your Docker Engine API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
