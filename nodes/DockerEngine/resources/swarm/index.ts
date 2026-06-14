import type { INodeProperties } from 'n8n-workflow';

export const swarmDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					]
				}
			},
			"options": [
				{
					"name": "Swarm Inspect",
					"value": "Swarm Inspect",
					"action": "Inspect swarm",
					"description": "Inspect swarm",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/swarm"
						}
					}
				},
				{
					"name": "Swarm Init",
					"value": "Swarm Init",
					"action": "Initialize a new swarm",
					"description": "Initialize a new swarm",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/swarm/init"
						}
					}
				},
				{
					"name": "Swarm Join",
					"value": "Swarm Join",
					"action": "Join an existing swarm",
					"description": "Join an existing swarm",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/swarm/join"
						}
					}
				},
				{
					"name": "Swarm Leave",
					"value": "Swarm Leave",
					"action": "Leave a swarm",
					"description": "Leave a swarm",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/swarm/leave"
						}
					}
				},
				{
					"name": "Swarm Unlock",
					"value": "Swarm Unlock",
					"action": "Unlock a locked manager",
					"description": "Unlock a locked manager",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/swarm/unlock"
						}
					}
				},
				{
					"name": "Swarm Unlockkey",
					"value": "Swarm Unlockkey",
					"action": "Get the unlock key",
					"description": "Get the unlock key",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/swarm/unlockkey"
						}
					}
				},
				{
					"name": "Swarm Update",
					"value": "Swarm Update",
					"action": "Update a swarm",
					"description": "Update a swarm",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/swarm/update"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /swarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /swarm/init",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "Advertise Addr",
			"name": "AdvertiseAddr",
			"type": "string",
			"default": "",
			"description": "Externally reachable address advertised to other nodes. This can either be an address/port combination in the form `192.168.1.1:4567`, or an interface followed by a port number, like `eth0:4567`. If the port number is omitted, the port number from the listen address is used. If `AdvertiseAddr` is not specified, it will be automatically detected when possible.",
			"routing": {
				"send": {
					"property": "AdvertiseAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "Data Path Addr",
			"name": "DataPathAddr",
			"type": "string",
			"default": "",
			"description": "Address or interface to use for data path traffic (format: `<ip|interface>`), for example,  `192.168.1.1`,\nor an interface, like `eth0`. If `DataPathAddr` is unspecified, the same address as `AdvertiseAddr`\nis used.\n\nThe `DataPathAddr` specifies the address that global scope network drivers will publish towards other\nnodes in order to reach the containers running on this node. Using this parameter it is possible to\nseparate the container data traffic from the management traffic of the cluster.\n",
			"routing": {
				"send": {
					"property": "DataPathAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "Force New Cluster",
			"name": "ForceNewCluster",
			"type": "boolean",
			"default": true,
			"description": "Force creation of a new swarm.",
			"routing": {
				"send": {
					"property": "ForceNewCluster",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "Listen Addr",
			"name": "ListenAddr",
			"type": "string",
			"default": "",
			"description": "Listen address used for inter-manager communication, as well as determining the networking interface used for the VXLAN Tunnel Endpoint (VTEP). This can either be an address/port combination in the form `192.168.1.1:4567`, or an interface followed by a port number, like `eth0:4567`. If the port number is omitted, the default swarm listening port is used.",
			"routing": {
				"send": {
					"property": "ListenAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "Spec",
			"name": "Spec",
			"type": "json",
			"default": "{\n  \"CAConfig\": {\n    \"ExternalCAs\": [\n      {\n        \"Protocol\": \"cfssl\"\n      }\n    ],\n    \"NodeCertExpiry\": 7776000000000000\n  },\n  \"Dispatcher\": {\n    \"HeartbeatPeriod\": 5000000000\n  },\n  \"EncryptionConfig\": {\n    \"AutoLockManagers\": false\n  },\n  \"Labels\": {\n    \"com.example.corp.department\": \"engineering\",\n    \"com.example.corp.type\": \"production\"\n  },\n  \"Name\": \"default\",\n  \"Orchestration\": {\n    \"TaskHistoryRetentionLimit\": 10\n  },\n  \"Raft\": {\n    \"ElectionTick\": 3,\n    \"HeartbeatTick\": 1,\n    \"LogEntriesForSlowFollowers\": 500,\n    \"SnapshotInterval\": 10000\n  },\n  \"TaskDefaults\": {\n    \"LogDriver\": {\n      \"Name\": \"json-file\",\n      \"Options\": {\n        \"max-file\": \"10\",\n        \"max-size\": \"100m\"\n      }\n    }\n  }\n}",
			"description": "User modifiable swarm configuration.",
			"routing": {
				"send": {
					"property": "Spec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Init"
					]
				}
			}
		},
		{
			"displayName": "POST /swarm/join",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "Advertise Addr",
			"name": "AdvertiseAddr",
			"type": "string",
			"default": "",
			"description": "Externally reachable address advertised to other nodes. This can either be an address/port combination in the form `192.168.1.1:4567`, or an interface followed by a port number, like `eth0:4567`. If the port number is omitted, the port number from the listen address is used. If `AdvertiseAddr` is not specified, it will be automatically detected when possible.",
			"routing": {
				"send": {
					"property": "AdvertiseAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "Data Path Addr",
			"name": "DataPathAddr",
			"type": "string",
			"default": "",
			"description": "Address or interface to use for data path traffic (format: `<ip|interface>`), for example,  `192.168.1.1`,\nor an interface, like `eth0`. If `DataPathAddr` is unspecified, the same address as `AdvertiseAddr`\nis used.\n\nThe `DataPathAddr` specifies the address that global scope network drivers will publish towards other\nnodes in order to reach the containers running on this node. Using this parameter it is possible to\nseparate the container data traffic from the management traffic of the cluster.\n",
			"routing": {
				"send": {
					"property": "DataPathAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "Join Token",
			"name": "JoinToken",
			"type": "string",
			"default": "",
			"description": "Secret token for joining this swarm.",
			"routing": {
				"send": {
					"property": "JoinToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "Listen Addr",
			"name": "ListenAddr",
			"type": "string",
			"default": "",
			"description": "Listen address used for inter-manager communication if the node gets promoted to manager, as well as determining the networking interface used for the VXLAN Tunnel Endpoint (VTEP).",
			"routing": {
				"send": {
					"property": "ListenAddr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "Remote Addrs",
			"name": "RemoteAddrs",
			"type": "string",
			"default": "",
			"description": "Addresses of manager nodes already participating in the swarm.",
			"routing": {
				"send": {
					"property": "RemoteAddrs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Join"
					]
				}
			}
		},
		{
			"displayName": "POST /swarm/leave",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Leave"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Force leave swarm, even if this is the last manager or that it will break the cluster.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "force",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Leave"
					]
				}
			}
		},
		{
			"displayName": "POST /swarm/unlock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Unlock"
					]
				}
			}
		},
		{
			"displayName": "Unlock Key",
			"name": "UnlockKey",
			"type": "string",
			"default": "",
			"description": "The swarm's unlock key.",
			"routing": {
				"send": {
					"property": "UnlockKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Unlock"
					]
				}
			}
		},
		{
			"displayName": "GET /swarm/unlockkey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Unlockkey"
					]
				}
			}
		},
		{
			"displayName": "POST /swarm/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version number of the swarm object being updated. This is required to avoid conflicting writes.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Rotate Worker Token",
			"name": "rotateWorkerToken",
			"description": "Rotate the worker join token.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "rotateWorkerToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Rotate Manager Token",
			"name": "rotateManagerToken",
			"description": "Rotate the manager join token.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "rotateManagerToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Rotate Manager Unlock Key",
			"name": "rotateManagerUnlockKey",
			"description": "Rotate the manager unlock key.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "rotateManagerUnlockKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "CA Config",
			"name": "CAConfig",
			"type": "json",
			"default": "{\n  \"ExternalCAs\": [\n    {\n      \"Protocol\": \"cfssl\"\n    }\n  ],\n  \"NodeCertExpiry\": 7776000000000000\n}",
			"description": "CA configuration.",
			"routing": {
				"send": {
					"property": "CAConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Dispatcher",
			"name": "Dispatcher",
			"type": "json",
			"default": "{\n  \"HeartbeatPeriod\": 5000000000\n}",
			"description": "Dispatcher configuration.",
			"routing": {
				"send": {
					"property": "Dispatcher",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config",
			"name": "EncryptionConfig",
			"type": "json",
			"default": "{\n  \"AutoLockManagers\": false\n}",
			"description": "Parameters related to encryption-at-rest.",
			"routing": {
				"send": {
					"property": "EncryptionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{\n  \"com.example.corp.department\": \"engineering\",\n  \"com.example.corp.type\": \"production\"\n}",
			"description": "User-defined key/value metadata.",
			"routing": {
				"send": {
					"property": "Labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "default",
			"description": "Name of the swarm.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Orchestration",
			"name": "Orchestration",
			"type": "json",
			"default": "{\n  \"TaskHistoryRetentionLimit\": 10\n}",
			"description": "Orchestration configuration.",
			"routing": {
				"send": {
					"property": "Orchestration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Raft",
			"name": "Raft",
			"type": "json",
			"default": "{\n  \"ElectionTick\": 3,\n  \"HeartbeatTick\": 1,\n  \"LogEntriesForSlowFollowers\": 500,\n  \"SnapshotInterval\": 10000\n}",
			"description": "Raft configuration.",
			"routing": {
				"send": {
					"property": "Raft",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
		{
			"displayName": "Task Defaults",
			"name": "TaskDefaults",
			"type": "json",
			"default": "{\n  \"LogDriver\": {\n    \"Name\": \"json-file\",\n    \"Options\": {\n      \"max-file\": \"10\",\n      \"max-size\": \"100m\"\n    }\n  }\n}",
			"description": "Defaults for creating tasks in this cluster.",
			"routing": {
				"send": {
					"property": "TaskDefaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Swarm"
					],
					"operation": [
						"Swarm Update"
					]
				}
			}
		},
];
