/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type * as vscode from 'vscode';
import { ExtHostAideDevtoolsShape, IMainContext, MainContext, MainThreadAideDevtoolsShape } from './extHost.protocol.js';
import { Emitter } from '../../../base/common/event.js';

export class ExtHostAideDevtools implements ExtHostAideDevtoolsShape {
	private _proxy: MainThreadAideDevtoolsShape;

	private _onDidChangeInspectingHost = new Emitter<boolean>();
	onDidChangeInspectingHost = this._onDidChangeInspectingHost.event;

	constructor(
		mainContext: IMainContext
	) {
		this._proxy = mainContext.getProxy(MainContext.MainThreadAideDevtools);
	}

	setDevtoolsStatus(status: vscode.AideDevtoolsStatusType): void {
		this._proxy.$setDevtoolsStatus(status);
	}

	$onDidChangeInspecting(isInspecting: boolean): void {
		this._onDidChangeInspectingHost.fire(isInspecting);
	}
}
