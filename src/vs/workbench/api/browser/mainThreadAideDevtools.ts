/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../base/common/lifecycle.js';
import { AideDevtoolsStatus, IAideDevtoolsService } from '../../contrib/aideAgent/common/aideDevtoolsService.js';
import { extHostNamedCustomer, IExtHostContext } from '../../services/extensions/common/extHostCustomers.js';
import { ExtHostAideDevtoolsShape, ExtHostContext, MainContext, MainThreadAideDevtoolsShape } from '../common/extHost.protocol.js';

@extHostNamedCustomer(MainContext.MainThreadAideDevtools)
export class MainThreadAideDevtools extends Disposable implements MainThreadAideDevtoolsShape {
	readonly _proxy: ExtHostAideDevtoolsShape;

	constructor(
		extHostContext: IExtHostContext,
		@IAideDevtoolsService private readonly _aideDevtoolsService: IAideDevtoolsService
	) {
		super();

		this._proxy = extHostContext.getProxy(ExtHostContext.ExtHostAideDevtools);
	}


	$setDevtoolsStatus(status: AideDevtoolsStatus): void {
		this._aideDevtoolsService.devtoolsStatus = status;
	}
}
