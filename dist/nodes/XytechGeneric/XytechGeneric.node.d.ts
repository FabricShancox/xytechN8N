import type { INodeType, INodeTypeDescription, INodeExecutionData, INodePropertyOptions, ILoadOptionsFunctions } from 'n8n-workflow';
export declare class XytechGeneric implements INodeType {
    description: INodeTypeDescription;
    methods: {
        loadOptions: {
            getDocumentOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getEndpointOptionsForDoc(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
            getFieldNamesForDoc(this: ILoadOptionsFunctions): Promise<{
                name: string;
                value: string;
            }[]>;
            getNonDateFieldNamesForDoc(this: ILoadOptionsFunctions): Promise<{
                name: string;
                value: string;
            }[]>;
            getDateFieldNamesForDoc(this: ILoadOptionsFunctions): Promise<{
                name: string;
                value: string;
            }[]>;
        };
    };
    execute(this: any): Promise<INodeExecutionData[][]>;
}
