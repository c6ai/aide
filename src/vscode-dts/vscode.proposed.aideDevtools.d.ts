/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

declare module 'vscode' {
	export enum AideDevtoolsStatus {
		Idle = 'idle',
		ServerConnected = 'server-connected',
		DevtoolsConnected = 'devtools-connected',
		Error = 'error',
	}

	export type AideDevtoolsStatusType = `${AideDevtoolsStatus}`;

	export namespace aideDevtools {
		/**
		 * An event that is emitted when the devtools start or stop inspecting a host.
		 */
		export const onDidChangeInspecting: Event<boolean>;
		/**
		 * An event that is emitted when the status of the devtools changes
		 */
		export const setDevtoolsStatus: (status: AideDevtoolsStatusType) => void;
	}
}
