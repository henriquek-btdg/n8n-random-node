import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeConnectionType,
	NodeOperationError,
} from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Random',
		name: 'random',
		icon: 'file:dices.svg',
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Generate random numbers using Random.org',
		defaults: {
			name: 'Random',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'True Random Number Generator',
						value: 'randomNumber',
						description: 'Generate a truly random number using Random.org',
						action: 'Generate a random number',
					},
				],
				default: 'randomNumber',
			},
			{
				displayName: 'Min',
				name: 'min',
				type: 'number',
				default: 1,
				placeholder: '1',
				description: 'Minimum value (inclusive)',
				displayOptions: {
					show: {
						operation: ['randomNumber'],
					},
				},
			},
			{
				displayName: 'Max',
				name: 'max',
				type: 'number',
				default: 100,
				placeholder: '100',
				description: 'Maximum value (inclusive)',
				displayOptions: {
					show: {
						operation: ['randomNumber'],
					},
				},
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const operation = this.getNodeParameter('operation', 0) as string;

		for (let i = 0; i < items.length; i++) {
			try {
				if (operation === 'randomNumber') {
					const min = this.getNodeParameter('min', i) as number;
					const max = this.getNodeParameter('max', i) as number;

					// Validação básica
					if (min > max) {
						throw new NodeOperationError(
							this.getNode(),
							`Min value (${min}) cannot be greater than Max value (${max})`,
							{ itemIndex: i }
						);
					}

					// Fazer requisição para Random.org
					const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
					
					const response = await this.helpers.request({
						method: 'GET',
						url: url,
						headers: {
							'User-Agent': 'n8n-random-node/1.0.0',
						},
					});

					// Converter resposta para número
					const randomNumber = parseInt(response.trim());

					// Preparar dados de saída
					const newItem: INodeExecutionData = {
						json: {
							randomNumber,
							min,
							max,
							source: 'Random.org',
							timestamp: new Date().toISOString(),
						},
					};

					returnData.push(newItem);
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: String(error),
						},
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}