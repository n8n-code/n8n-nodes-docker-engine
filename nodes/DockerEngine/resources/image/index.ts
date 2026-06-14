import type { INodeProperties } from 'n8n-workflow';

export const imageDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					]
				}
			},
			"options": [
				{
					"name": "Image Build",
					"value": "Image Build",
					"action": "Build an image",
					"description": "Build an image from a tar archive with a `Dockerfile` in it.\n\nThe `Dockerfile` specifies how the image is built from the tar archive. It is typically in the archive's root, but can be at a different path or have a different name by specifying the `dockerfile` parameter. [See the `Dockerfile` reference for more information](https://docs.docker.com/engine/reference/builder/).\n\nThe Docker daemon performs a preliminary validation of the `Dockerfile` before starting the build, and returns an error if the syntax is incorrect. After that, each instruction is run one-by-one until the ID of the new image is output.\n\nThe build is canceled if the client drops the connection by quitting or being killed.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/build"
						}
					}
				},
				{
					"name": "Build Prune",
					"value": "Build Prune",
					"action": "Delete builder cache",
					"description": "Delete builder cache",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/build/prune"
						}
					}
				},
				{
					"name": "Image Commit",
					"value": "Image Commit",
					"action": "Create a new image from a container",
					"description": "Create a new image from a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/commit"
						}
					}
				},
				{
					"name": "Image Create",
					"value": "Image Create",
					"action": "Create an image",
					"description": "Create an image by either pulling it from a registry or importing it.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/images/create"
						}
					}
				},
				{
					"name": "Image Get All",
					"value": "Image Get All",
					"action": "Export several images",
					"description": "Get a tarball containing all images and metadata for several image repositories.\n\nFor each value of the `names` parameter: if it is a specific name and tag (e.g. `ubuntu:latest`), then only that image (and its parents) are returned; if it is an image ID, similarly only that image (and its parents) are returned and there would be no names referenced in the 'repositories' file for this image ID.\n\nFor details on the format, see [the export image endpoint](#operation/ImageGet).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/get"
						}
					}
				},
				{
					"name": "Image List",
					"value": "Image List",
					"action": "List Images",
					"description": "Returns a list of images on the server. Note that it uses a different, smaller representation of an image than inspecting a single image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/json"
						}
					}
				},
				{
					"name": "Image Load",
					"value": "Image Load",
					"action": "Import images",
					"description": "Load a set of images and tags into a repository.\n\nFor details on the format, see [the export image endpoint](#operation/ImageGet).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/images/load"
						}
					}
				},
				{
					"name": "Image Prune",
					"value": "Image Prune",
					"action": "Delete unused images",
					"description": "Delete unused images",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/images/prune"
						}
					}
				},
				{
					"name": "Image Search",
					"value": "Image Search",
					"action": "Search images",
					"description": "Search for an image on Docker Hub.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/search"
						}
					}
				},
				{
					"name": "Image Delete",
					"value": "Image Delete",
					"action": "Remove an image",
					"description": "Remove an image, along with any untagged parent images that were\nreferenced by that image.\n\nImages can't be removed if they have descendant images, are being\nused by a running container or are being used by a build.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/images/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Image Get",
					"value": "Image Get",
					"action": "Export an image",
					"description": "Get a tarball containing all images and metadata for a repository.\n\nIf `name` is a specific name and tag (e.g. `ubuntu:latest`), then only that image (and its parents) are returned. If `name` is an image ID, similarly only that image (and its parents) are returned, but with the exclusion of the `repositories` file in the tarball, as there were no image names referenced.\n\n### Image tarball format\n\nAn image tarball contains one directory per image layer (named using its long ID), each containing these files:\n\n- `VERSION`: currently `1.0` - the file format version\n- `json`: detailed layer information, similar to `docker inspect layer_id`\n- `layer.tar`: A tarfile containing the filesystem changes in this layer\n\nThe `layer.tar` file contains `aufs` style `.wh..wh.aufs` files and directories for storing attribute changes and deletions.\n\nIf the tarball defines a repository, the tarball should also include a `repositories` file at the root that contains a list of repository and tag names mapped to layer IDs.\n\n```json\n{\n  \"hello-world\": {\n    \"latest\": \"565a9d68a73f6706862bfe8409a7f659776d4d60a8d096eb4a3cbce6999cc2a1\"\n  }\n}\n```\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/{{$parameter[\"name\"]}}/get"
						}
					}
				},
				{
					"name": "Image History",
					"value": "Image History",
					"action": "Get the history of an image",
					"description": "Return parent layers of an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/{{$parameter[\"name\"]}}/history"
						}
					}
				},
				{
					"name": "Image Inspect",
					"value": "Image Inspect",
					"action": "Inspect an image",
					"description": "Return low-level information about an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/images/{{$parameter[\"name\"]}}/json"
						}
					}
				},
				{
					"name": "Image Push",
					"value": "Image Push",
					"action": "Push an image",
					"description": "Push an image to a registry.\n\nIf you wish to push an image on to a private registry, that image must already have a tag which references the registry. For example, `registry.example.com/myimage:latest`.\n\nThe push is cancelled if the HTTP connection is closed.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/images/{{$parameter[\"name\"]}}/push"
						}
					}
				},
				{
					"name": "Image Tag",
					"value": "Image Tag",
					"action": "Tag an image",
					"description": "Tag an image so that it becomes part of a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/images/{{$parameter[\"name\"]}}/tag"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /build",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Dockerfile",
			"name": "dockerfile",
			"description": "Path within the build context to the `Dockerfile`. This is ignored if `remote` is specified and points to an external `Dockerfile`.",
			"default": "Dockerfile",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dockerfile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "T",
			"name": "t",
			"description": "A name and optional tag to apply to the image in the `name:tag` format. If you omit the tag the default `latest` value is assumed. You can provide several `t` parameters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "t",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Extrahosts",
			"name": "extrahosts",
			"description": "Extra hosts to add to /etc/hosts",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "extrahosts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Remote",
			"name": "remote",
			"description": "A Git repository URI or HTTP/HTTPS context URI. If the URI points to a single text file, the file’s contents are placed into a file called `Dockerfile` and the image is built from that file. If the URI points to a tarball, the file is downloaded by the daemon and the contents therein used as the context for the build. If the URI points to a tarball and the `dockerfile` parameter is also specified, there must be a file with the corresponding path inside the tarball.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "remote",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "Suppress verbose build output.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Nocache",
			"name": "nocache",
			"description": "Do not use the cache when building the image.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "nocache",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Cachefrom",
			"name": "cachefrom",
			"description": "JSON array of images used for build cache resolution.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cachefrom",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Pull",
			"name": "pull",
			"description": "Attempt to pull the image even if an older image exists locally.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pull",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Rm",
			"name": "rm",
			"description": "Remove intermediate containers after a successful build.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "rm",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Forcerm",
			"name": "forcerm",
			"description": "Always remove intermediate containers, even upon failure.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "forcerm",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Memory",
			"name": "memory",
			"description": "Set memory limit for build.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Memswap",
			"name": "memswap",
			"description": "Total memory (memory + swap). Set as `-1` to disable swap.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "memswap",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Cpushares",
			"name": "cpushares",
			"description": "CPU shares (relative weight).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "cpushares",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Cpusetcpus",
			"name": "cpusetcpus",
			"description": "CPUs in which to allow execution (e.g., `0-3`, `0,1`).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cpusetcpus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Cpuperiod",
			"name": "cpuperiod",
			"description": "The length of a CPU period in microseconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "cpuperiod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Cpuquota",
			"name": "cpuquota",
			"description": "Microseconds of CPU time that the container can get in a CPU period.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "cpuquota",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Buildargs",
			"name": "buildargs",
			"description": "JSON map of string pairs for build-time variables. Users pass these values at build-time. Docker uses the buildargs as the environment context for commands run via the `Dockerfile` RUN instruction, or for variable expansion in other `Dockerfile` instructions. This is not meant for passing secret values. [Read more about the buildargs instruction.](https://docs.docker.com/engine/reference/builder/#arg)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "buildargs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Shmsize",
			"name": "shmsize",
			"description": "Size of `/dev/shm` in bytes. The size must be greater than 0. If omitted the system uses 64MB.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "shmsize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Squash",
			"name": "squash",
			"description": "Squash the resulting images layers into a single layer. *(Experimental release only.)*",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "squash",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"description": "Arbitrary key/value labels to set on the image, as a JSON map of string pairs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "labels",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Networkmode",
			"name": "networkmode",
			"description": "Sets the networking mode for the run commands during build. Supported standard values are: `bridge`, `host`, `none`, and `container:<name|id>`. Any other value is taken as a custom network's name to which this container should connect to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "networkmode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-type",
			"default": "application/x-tar",
			"type": "options",
			"options": [
				{
					"name": "Application X Tar",
					"value": "application/x-tar"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Content-type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "X Registry Config",
			"name": "X-Registry-Config",
			"description": "This is a base64-encoded JSON object with auth configurations for multiple registries that a build may refer to.\n\nThe key is a registry URL, and the value is an auth configuration object, [as described in the authentication section](#section/Authentication). For example:\n\n```\n{\n  \"docker.example.com\": {\n    \"username\": \"janedoe\",\n    \"password\": \"hunter2\"\n  },\n  \"https://index.docker.io/v1/\": {\n    \"username\": \"mobydock\",\n    \"password\": \"conta1n3rize14\"\n  }\n}\n```\n\nOnly the registry domain name (and port if not the default 443) are required. However, for legacy reasons, the Docker Hub registry must be specified with both a `https://` prefix and a `/v1/` suffix even though Docker will prefer to use the v2 registry API.\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Registry-Config": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "POST /build<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Build"
					]
				}
			}
		},
		{
			"displayName": "POST /build/prune",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Build Prune"
					]
				}
			}
		},
		{
			"displayName": "POST /commit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Container",
			"name": "container",
			"description": "The ID or name of the container to commit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "container",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Repo",
			"name": "repo",
			"description": "Repository name for the created image",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "Tag name for the create image",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"description": "Commit message",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "comment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Author",
			"name": "author",
			"description": "Author of the image (e.g., `John Hannibal Smith <hannibal@a-team.com>`)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "author",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Pause",
			"name": "pause",
			"description": "Whether to pause the container before committing",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "pause",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Changes",
			"name": "changes",
			"description": "`Dockerfile` instructions to apply while committing",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Args Escaped",
			"name": "ArgsEscaped",
			"type": "boolean",
			"default": true,
			"description": "Command is already escaped (Windows only)",
			"routing": {
				"send": {
					"property": "ArgsEscaped",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Attach Stderr",
			"name": "AttachStderr",
			"type": "boolean",
			"default": true,
			"description": "Whether to attach to `stderr`.",
			"routing": {
				"send": {
					"property": "AttachStderr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Attach Stdin",
			"name": "AttachStdin",
			"type": "boolean",
			"default": false,
			"description": "Whether to attach to `stdin`.",
			"routing": {
				"send": {
					"property": "AttachStdin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Attach Stdout",
			"name": "AttachStdout",
			"type": "boolean",
			"default": true,
			"description": "Whether to attach to `stdout`.",
			"routing": {
				"send": {
					"property": "AttachStdout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Cmd",
			"name": "Cmd",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "Cmd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Domainname",
			"name": "Domainname",
			"type": "string",
			"default": "",
			"description": "The domain name to use for the container.",
			"routing": {
				"send": {
					"property": "Domainname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Entrypoint",
			"name": "Entrypoint",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "Entrypoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Env",
			"name": "Env",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of environment variables to set inside the container in the form `[\"VAR=value\", ...]`. A variable without `=` is removed from the environment, rather than to have an empty value.\n",
			"routing": {
				"send": {
					"property": "Env",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Exposed Ports",
			"name": "ExposedPorts",
			"type": "json",
			"default": "{}",
			"description": "An object mapping ports to an empty object in the form:\n\n`{\"<port>/<tcp|udp>\": {}}`\n",
			"routing": {
				"send": {
					"property": "ExposedPorts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Healthcheck",
			"name": "Healthcheck",
			"type": "json",
			"default": "{\n  \"Test\": [\n    null\n  ]\n}",
			"description": "A test to perform to check that the container is healthy.",
			"routing": {
				"send": {
					"property": "Healthcheck",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Hostname",
			"name": "Hostname",
			"type": "string",
			"default": "",
			"description": "The hostname to use for the container, as a valid RFC 1123 hostname.",
			"routing": {
				"send": {
					"property": "Hostname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Image",
			"name": "Image",
			"type": "string",
			"default": "",
			"description": "The name of the image to use when creating the container",
			"routing": {
				"send": {
					"property": "Image",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{}",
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
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "MacAddress",
			"type": "string",
			"default": "",
			"description": "MAC address of the container.",
			"routing": {
				"send": {
					"property": "MacAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Network Disabled",
			"name": "NetworkDisabled",
			"type": "boolean",
			"default": true,
			"description": "Disable networking for the container.",
			"routing": {
				"send": {
					"property": "NetworkDisabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "On Build",
			"name": "OnBuild",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "`ONBUILD` metadata that were defined in the image's `Dockerfile`.",
			"routing": {
				"send": {
					"property": "OnBuild",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Open Stdin",
			"name": "OpenStdin",
			"type": "boolean",
			"default": false,
			"description": "Open `stdin`",
			"routing": {
				"send": {
					"property": "OpenStdin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Shell",
			"name": "Shell",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Shell for when `RUN`, `CMD`, and `ENTRYPOINT` uses a shell.",
			"routing": {
				"send": {
					"property": "Shell",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Stdin Once",
			"name": "StdinOnce",
			"type": "boolean",
			"default": false,
			"description": "Close `stdin` after one attached client disconnects",
			"routing": {
				"send": {
					"property": "StdinOnce",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Stop Signal",
			"name": "StopSignal",
			"type": "string",
			"default": "SIGTERM",
			"description": "Signal to stop a container as a string or unsigned integer.",
			"routing": {
				"send": {
					"property": "StopSignal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Stop Timeout",
			"name": "StopTimeout",
			"type": "number",
			"default": 10,
			"description": "Timeout to stop a container in seconds.",
			"routing": {
				"send": {
					"property": "StopTimeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Tty",
			"name": "Tty",
			"type": "boolean",
			"default": false,
			"description": "Attach standard streams to a TTY, including `stdin` if it is not closed.",
			"routing": {
				"send": {
					"property": "Tty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "User",
			"type": "string",
			"default": "",
			"description": "The user that commands are run as inside the container.",
			"routing": {
				"send": {
					"property": "User",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Volumes",
			"name": "Volumes",
			"type": "json",
			"default": "{\n  \"additionalProperties\": {}\n}",
			"description": "An object mapping mount point paths inside the container to empty objects.",
			"routing": {
				"send": {
					"property": "Volumes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "Working Dir",
			"name": "WorkingDir",
			"type": "string",
			"default": "",
			"description": "The working directory for commands to run in.",
			"routing": {
				"send": {
					"property": "WorkingDir",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /images/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "From Image",
			"name": "fromImage",
			"description": "Name of the image to pull. The name may include a tag or digest. This parameter may only be used when pulling an image. The pull is cancelled if the HTTP connection is closed.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fromImage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "From Src",
			"name": "fromSrc",
			"description": "Source to import. The value may be a URL from which the image can be retrieved or `-` to read the image from the request body. This parameter may only be used when importing an image.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fromSrc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "Repo",
			"name": "repo",
			"description": "Repository name given to an image when it is imported. The repo may include a tag. This parameter may only be used when importing an image.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "Tag or digest. If empty when pulling an image, this causes all tags for the given image to be pulled.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"description": "A base64-encoded auth configuration. [See the authentication section for details.](#section/Authentication)",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Registry-Auth": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "POST /images/create<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Create"
					]
				}
			}
		},
		{
			"displayName": "GET /images/get",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Get All"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "names",
			"description": "Image names to filter by",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Get All"
					]
				}
			}
		},
		{
			"displayName": "GET /images/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image List"
					]
				}
			}
		},
		{
			"displayName": "All",
			"name": "all",
			"description": "Show all images. Only images from a final layer (no children) are shown by default.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "all",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the images list. Available filters:\n\n- `before`=(`<image-name>[:<tag>]`,  `<image id>` or `<image@digest>`)\n- `dangling=true`\n- `label=key` or `label=\"key=value\"` of an image label\n- `reference`=(`<image-name>[:<tag>]`)\n- `since`=(`<image-name>[:<tag>]`,  `<image id>` or `<image@digest>`)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image List"
					]
				}
			}
		},
		{
			"displayName": "Digests",
			"name": "digests",
			"description": "Show digest information as a `RepoDigests` field on each image.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "digests",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image List"
					]
				}
			}
		},
		{
			"displayName": "POST /images/load",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Load"
					]
				}
			}
		},
		{
			"displayName": "Quiet",
			"name": "quiet",
			"description": "Suppress progress details during load.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "quiet",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Load"
					]
				}
			}
		},
		{
			"displayName": "POST /images/load<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Load"
					]
				}
			}
		},
		{
			"displayName": "POST /images/prune",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Prune"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the prune list, encoded as JSON (a `map[string][]string`). Available filters:\n\n- `dangling=<boolean>` When set to `true` (or `1`), prune only\n   unused *and* untagged images. When set to `false`\n   (or `0`), all unused images are pruned.\n- `until=<string>` Prune images created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.\n- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune images with (or without, in case `label!=...` is used) the specified labels.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Prune"
					]
				}
			}
		},
		{
			"displayName": "GET /images/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Search"
					]
				}
			}
		},
		{
			"displayName": "Term",
			"name": "term",
			"required": true,
			"description": "Term to search",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "term",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Search"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Maximum number of results to return",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Search"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the images list. Available filters:\n\n- `is-automated=(true|false)`\n- `is-official=(true|false)`\n- `stars=<number>` Matches images that has at least 'number' stars.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Search"
					]
				}
			}
		},
		{
			"displayName": "DELETE /images/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Delete"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Remove the image even if it is being used by stopped containers or has other tags",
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
						"Image"
					],
					"operation": [
						"Image Delete"
					]
				}
			}
		},
		{
			"displayName": "Noprune",
			"name": "noprune",
			"description": "Do not delete untagged parent images",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "noprune",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /images/{name}/get",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Get"
					]
				}
			}
		},
		{
			"displayName": "GET /images/{name}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image History"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image History"
					]
				}
			}
		},
		{
			"displayName": "GET /images/{name}/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Inspect"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /images/{name}/push",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Push"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Push"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "The tag to associate with the image on the registry.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Push"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"required": true,
			"description": "A base64-encoded auth configuration. [See the authentication section for details.](#section/Authentication)",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Registry-Auth": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Push"
					]
				}
			}
		},
		{
			"displayName": "POST /images/{name}/tag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Tag"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or ID to tag.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Tag"
					]
				}
			}
		},
		{
			"displayName": "Repo",
			"name": "repo",
			"description": "The repository to tag in. For example, `someuser/someimage`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "repo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Tag"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "The name of the new tag.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Image"
					],
					"operation": [
						"Image Tag"
					]
				}
			}
		},
];
