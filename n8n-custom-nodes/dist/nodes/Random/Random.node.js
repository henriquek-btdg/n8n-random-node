"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class Random {
    constructor() {
        this.description = {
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
            inputs: ["main" /* NodeConnectionType.Main */],
            outputs: ["main" /* NodeConnectionType.Main */],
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
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const operation = this.getNodeParameter('operation', 0);
        for (let i = 0; i < items.length; i++) {
            try {
                if (operation === 'randomNumber') {
                    const min = this.getNodeParameter('min', i);
                    const max = this.getNodeParameter('max', i);
                    // Validação básica
                    if (min > max) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Min value (${min}) cannot be greater than Max value (${max})`, { itemIndex: i });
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
                    const newItem = {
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
            }
            catch (error) {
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
exports.Random = Random;
