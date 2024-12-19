/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { Emitter, Event } from '../../../../base/common/event.js';
import { Disposable } from '../../../../base/common/lifecycle.js';
import { IContextKey, IContextKeyService } from '../../../../platform/contextkey/common/contextkey.js';
import { createDecorator } from '../../../../platform/instantiation/common/instantiation.js';
import { CONTEXT_DEVTOOLS_STATUS } from './aideAgentContextKeys.js';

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

export class AideDevtoolsService extends Disposable implements IAideDevtoolsService {
	declare _serviceBrand: undefined;

	private readonly _onDidChangeInspecting = this._register(new Emitter<boolean>());
	public readonly onDidChangeInspecting = this._onDidChangeInspecting.event;

	private readonly _onDidChangeStatus = this._register(new Emitter<AideDevtoolsStatus>());
	public readonly onDidChangeStatus = this._onDidChangeStatus.event;

	private _devtoolsStatus: IContextKey<AideDevtoolsStatusType>;
	get devtoolsStatus(): AideDevtoolsStatusType {
		return this._devtoolsStatus.get() || AideDevtoolsStatus.Idle;
	}

	set devtoolsStatus(status: AideDevtoolsStatus) {
		this._devtoolsStatus.set(status);
		this._onDidChangeStatus.fire(status);
	}

	startInspecting(): void {
		this._onDidChangeInspecting.fire(true);
	}

	stopInspecting(): void {
		this._onDidChangeInspecting.fire(false);
	}

	constructor(@IContextKeyService contextKeyService: IContextKeyService) {
		super();
		this._devtoolsStatus = CONTEXT_DEVTOOLS_STATUS.bindTo(contextKeyService);
	}
}
