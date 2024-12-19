/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { Event } from '../../../../base/common/event.js';
import { createDecorator } from '../../../../platform/instantiation/common/instantiation.js';

export const IAideDevtoolsService = createDecorator<IAideDevtoolsService>('IAideDevtoolsService');
export interface IAideDevtoolsService {

	_serviceBrand: undefined;
	onDidChangeInspecting: Event<boolean>;
	devtoolsStatus: AideDevtoolsStatusType;
}

export enum AideDevtoolsStatus {
	Idle = 'idle',
	ServerConnected = 'server-connected',
	DevtoolsConnected = 'devtools-connected',
	Error = 'error',
}

export type AideDevtoolsStatusType = `${AideDevtoolsStatus}`;

