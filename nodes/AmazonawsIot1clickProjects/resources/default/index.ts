import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Device With Placement",
					"value": "Associate Device With Placement",
					"action": "Associate Device With Placement",
					"description": "Associates a physical device with a placement.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}/devices/{{$parameter[\"deviceTemplateName\"]}}"
						}
					}
				},
				{
					"name": "Disassociate Device From Placement",
					"value": "Disassociate Device From Placement",
					"action": "Disassociate Device From Placement",
					"description": "Removes a physical device from a placement.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}/devices/{{$parameter[\"deviceTemplateName\"]}}"
						}
					}
				},
				{
					"name": "Create Placement",
					"value": "Create Placement",
					"action": "Create Placement",
					"description": "Creates an empty placement.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements"
						}
					}
				},
				{
					"name": "List Placements",
					"value": "List Placements",
					"action": "List Placements",
					"description": "Lists the placement(s) of a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements"
						}
					}
				},
				{
					"name": "Create Project",
					"value": "Create Project",
					"action": "Create Project",
					"description": "Creates an empty project with a placement template. A project contains zero or more placements that adhere to the placement template defined in the project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/projects"
						}
					}
				},
				{
					"name": "List Projects",
					"value": "List Projects",
					"action": "List Projects",
					"description": "Lists the AWS IoT 1-Click project(s) associated with your AWS account and region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects"
						}
					}
				},
				{
					"name": "Delete Placement",
					"value": "Delete Placement",
					"action": "Delete Placement",
					"description": "<p>Deletes a placement. To delete a placement, it must not have any devices associated with it.</p> <note> <p>When you delete a placement, all associated data becomes irretrievable.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}"
						}
					}
				},
				{
					"name": "Describe Placement",
					"value": "Describe Placement",
					"action": "Describe Placement",
					"description": "Describes a placement in a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}"
						}
					}
				},
				{
					"name": "Update Placement",
					"value": "Update Placement",
					"action": "Update Placement",
					"description": "Updates a placement with the given attributes. To clear an attribute, pass an empty value (i.e., \"\").",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}"
						}
					}
				},
				{
					"name": "Delete Project",
					"value": "Delete Project",
					"action": "Delete Project",
					"description": "<p>Deletes a project. To delete a project, it must not have any placements associated with it.</p> <note> <p>When you delete a project, all associated data becomes irretrievable.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/projects/{{$parameter[\"projectName\"]}}"
						}
					}
				},
				{
					"name": "Describe Project",
					"value": "Describe Project",
					"action": "Describe Project",
					"description": "Returns an object describing a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"projectName\"]}}"
						}
					}
				},
				{
					"name": "Update Project",
					"value": "Update Project",
					"action": "Update Project",
					"description": "Updates a project associated with your AWS account and region. With the exception of device template names, you can pass just the values that need to be updated because the update request will change only the values that are provided. To clear a value, pass the empty string (i.e., <code>\"\"</code>).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/projects/{{$parameter[\"projectName\"]}}"
						}
					}
				},
				{
					"name": "Get Devices In Placement",
					"value": "Get Devices In Placement",
					"action": "Get Devices In Placement",
					"description": "Returns an object enumerating the devices in a placement.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"projectName\"]}}/placements/{{$parameter[\"placementName\"]}}/devices"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the tags (metadata key/value pairs) which you have assigned to the resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Creates or modifies tags for a resource. Tags are key/value pairs (metadata) that can be used to manage a resource. For more information, see <a href=\"https://aws.amazon.com/answers/account-management/aws-tagging-strategies/\">AWS Tagging Strategies</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes one or more tags (metadata key/value pairs) from a resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /projects/{projectName}/placements/{placementName}/devices/{deviceTemplateName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project containing the placement in which to associate the device.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the placement in which to associate the device.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"displayName": "Device Template Name",
			"name": "deviceTemplateName",
			"required": true,
			"description": "The device template name to associate with the device ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device ID",
			"name": "deviceId",
			"type": "string",
			"default": "",
			"description": "The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.",
			"routing": {
				"send": {
					"property": "deviceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Device With Placement"
					]
				}
			}
		},
		{
			"displayName": "DELETE /projects/{projectName}/placements/{placementName}/devices/{deviceTemplateName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Device From Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project that contains the placement.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Device From Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the placement that the device should be removed from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Device From Placement"
					]
				}
			}
		},
		{
			"displayName": "Device Template Name",
			"name": "deviceTemplateName",
			"required": true,
			"description": "The device ID that should be removed from the placement.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Device From Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Device From Placement"
					]
				}
			}
		},
		{
			"displayName": "POST /projects/{projectName}/placements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project in which to create the placement.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Placement Name",
			"name": "placementName",
			"type": "string",
			"default": "",
			"description": "The name of the placement to be created.",
			"routing": {
				"send": {
					"property": "placementName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Placement"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "attributes",
			"type": "json",
			"default": "{}",
			"description": "Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.",
			"routing": {
				"send": {
					"property": "attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Placement"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{projectName}/placements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Placements"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project containing the placements to be listed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Placements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Placements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per request. If not set, a default value of 100 is used.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Placements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Placements"
					]
				}
			}
		},
		{
			"displayName": "POST /projects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Name",
			"name": "projectName",
			"type": "string",
			"default": "",
			"description": "The name of the project to create.",
			"routing": {
				"send": {
					"property": "projectName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description for the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Placement Template",
			"name": "placementTemplate",
			"type": "json",
			"default": "{\n  \"deviceTemplates\": {}\n}",
			"description": "An object defining the template for a placement.",
			"routing": {
				"send": {
					"property": "placementTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {\"key1\": \"value1\", \"key2\": \"value2\"} }</code>. For more information, see <a href=\"https://aws.amazon.com/answers/account-management/aws-tagging-strategies/\">AWS Tagging Strategies</a>.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "GET /projects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per request. If not set, a default value of 100 is used.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Projects"
					]
				}
			}
		},
		{
			"displayName": "DELETE /projects/{projectName}/placements/{placementName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the empty placement to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project containing the empty placement to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Placement"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{projectName}/placements/{placementName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the placement within a project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The project containing the placement to be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Placement"
					]
				}
			}
		},
		{
			"displayName": "PUT /projects/{projectName}/placements/{placementName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the placement to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project containing the placement to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Placement"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "attributes",
			"type": "json",
			"default": "{}",
			"description": "The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.",
			"routing": {
				"send": {
					"property": "attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Placement"
					]
				}
			}
		},
		{
			"displayName": "DELETE /projects/{projectName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the empty project to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{projectName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Project"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project to be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Project"
					]
				}
			}
		},
		{
			"displayName": "PUT /projects/{projectName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional user-defined description for the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Placement Template",
			"name": "placementTemplate",
			"type": "json",
			"default": "{\n  \"deviceTemplates\": {}\n}",
			"description": "An object defining the template for a placement.",
			"routing": {
				"send": {
					"property": "placementTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{projectName}/placements/{placementName}/devices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Devices In Placement"
					]
				}
			}
		},
		{
			"displayName": "Project Name",
			"name": "projectName",
			"required": true,
			"description": "The name of the project containing the placement.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Devices In Placement"
					]
				}
			}
		},
		{
			"displayName": "Placement Name",
			"name": "placementName",
			"required": true,
			"description": "The name of the placement to get the devices from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Devices In Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Devices In Placement"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resource whose tags you want to list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resouce for which tag(s) should be added or modified.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The new or modifying tag(s) for the resource. See <a href=\"https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits\">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resource whose tag you want to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The keys of those tags which you want to remove.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
