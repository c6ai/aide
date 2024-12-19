/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { Emitter } from '../../../../base/common/event.js';
import { Disposable } from '../../../../base/common/lifecycle.js';
import { IContextKey, IContextKeyService } from '../../../../platform/contextkey/common/contextkey.js';
import { IEditorService } from '../../../services/editor/common/editorService.js';
import { WebviewInput } from '../../webviewPanel/browser/webviewEditorInput.js';
import { CONTEXT_DEVTOOLS_STATUS, CONTEXT_DEVTOOLS_IS_WEBVIEW_VISIBLE } from '../common/aideAgentContextKeys.js';
import { AideDevtoolsStatus, AideDevtoolsStatusType, IAideDevtoolsService } from '../common/aideDevtoolsService.js';


const aideWebviewId = 'aide.browser.view';

export class AideDevtoolsService extends Disposable implements IAideDevtoolsService {
	declare _serviceBrand: undefined;

	private readonly _onDidChangeInspecting = this._register(new Emitter<boolean>());
	public readonly onDidChangeInspecting = this._onDidChangeInspecting.event;

	private isWebviewVisible: IContextKey<boolean>;

	private readonly _onDidChangeStatus = this._register(new Emitter<AideDevtoolsStatus>());
	public readonly onDidChangeStatus = this._onDidChangeStatus.event;

	private _devtoolsStatus: IContextKey<AideDevtoolsStatusType>;
	get devtoolsStatus(): AideDevtoolsStatusType {
		return this._devtoolsStatus.get()!;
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

	constructor(
		@IContextKeyService contextKeyService: IContextKeyService,
		@IEditorService editorService: IEditorService,
	) {
		super();

		this.isWebviewVisible = CONTEXT_DEVTOOLS_IS_WEBVIEW_VISIBLE.bindTo(contextKeyService);
		this._devtoolsStatus = CONTEXT_DEVTOOLS_STATUS.bindTo(contextKeyService);

		this.checkIfWebviewIsActive(editorService, this.isWebviewVisible);
		this._register(editorService.onDidActiveEditorChange(() => {
			this.checkIfWebviewIsActive(editorService, this.isWebviewVisible);
		}));
	}

	private checkIfWebviewIsActive(editorService: IEditorService, isWebviewVisible: IContextKey<boolean>) {
		const activeEditor = editorService.activeEditor;
		const isVisible = activeEditor instanceof WebviewInput && activeEditor.providedId === aideWebviewId;
		isWebviewVisible.set(isVisible);
	}
}
