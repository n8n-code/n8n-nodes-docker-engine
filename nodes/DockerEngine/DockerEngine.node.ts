import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { containerDescription } from './resources/container';
import { imageDescription } from './resources/image';
import { networkDescription } from './resources/network';
import { volumeDescription } from './resources/volume';
import { execDescription } from './resources/exec';
import { swarmDescription } from './resources/swarm';
import { nodeDescription } from './resources/node';
import { serviceDescription } from './resources/service';
import { taskDescription } from './resources/task';
import { secretDescription } from './resources/secret';
import { configDescription } from './resources/config';
import { pluginDescription } from './resources/plugin';
import { systemDescription } from './resources/system';
import { distributionDescription } from './resources/distribution';
import { sessionExperimentalDescription } from './resources/session-experimental';
import { defaultDescription } from './resources/default';

export class DockerEngine implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Docker Engine',
                name: 'N8nDevDockerEngine',
                icon: { light: 'file:./docker-engine.png', dark: 'file:./docker-engine.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Engine API is Docker Engine\'s HTTP API for client communication.',
                defaults: { name: 'Docker Engine' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDockerEngineApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Container",
					"value": "Container",
					"description": "Create and manage containers.\n"
				},
				{
					"name": "Image",
					"value": "Image",
					"description": ""
				},
				{
					"name": "Network",
					"value": "Network",
					"description": "Networks are user-defined networks that containers can be attached to. See the [networking documentation](https://docs.docker.com/engine/userguide/networking/) for more information.\n"
				},
				{
					"name": "Volume",
					"value": "Volume",
					"description": "Create and manage persistent storage that can be attached to containers.\n"
				},
				{
					"name": "Exec",
					"value": "Exec",
					"description": "Run new commands inside running containers. See the [command-line reference](https://docs.docker.com/engine/reference/commandline/exec/) for more information.\n\nTo exec a command in a container, you first need to create an exec instance, then start it. These two API endpoints are wrapped up in a single command-line command, `docker exec`.\n"
				},
				{
					"name": "Swarm",
					"value": "Swarm",
					"description": "Engines can be clustered together in a swarm. See [the swarm mode documentation](https://docs.docker.com/engine/swarm/) for more information.\n"
				},
				{
					"name": "Node",
					"value": "Node",
					"description": "Nodes are instances of the Engine participating in a swarm. Swarm mode must be enabled for these endpoints to work.\n"
				},
				{
					"name": "Service",
					"value": "Service",
					"description": "Services are the definitions of tasks to run on a swarm. Swarm mode must be enabled for these endpoints to work.\n"
				},
				{
					"name": "Task",
					"value": "Task",
					"description": "A task is a container running on a swarm. It is the atomic scheduling unit of swarm. Swarm mode must be enabled for these endpoints to work.\n"
				},
				{
					"name": "Secret",
					"value": "Secret",
					"description": "Secrets are sensitive data that can be used by services. Swarm mode must be enabled for these endpoints to work.\n"
				},
				{
					"name": "Config",
					"value": "Config",
					"description": "Configs are application configurations that can be used by services. Swarm mode must be enabled for these endpoints to work.\n"
				},
				{
					"name": "Plugin",
					"value": "Plugin",
					"description": ""
				},
				{
					"name": "System",
					"value": "System",
					"description": ""
				},
				{
					"name": "Distribution",
					"value": "Distribution",
					"description": ""
				},
				{
					"name": "Session Experimental",
					"value": "Session Experimental",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...containerDescription,
		...imageDescription,
		...networkDescription,
		...volumeDescription,
		...execDescription,
		...swarmDescription,
		...nodeDescription,
		...serviceDescription,
		...taskDescription,
		...secretDescription,
		...configDescription,
		...pluginDescription,
		...systemDescription,
		...distributionDescription,
		...sessionExperimentalDescription,
		...defaultDescription
                ],
        };
}
