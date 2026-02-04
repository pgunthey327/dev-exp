import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
export function activate(context: vscode.ExtensionContext) {
    let panel: vscode.WebviewPanel;
     let disposable = vscode.commands.registerCommand('dev-exp.run', () => {
        panel = vscode.window.createWebviewPanel(
            'dexExpUI', // The internal ID of the webview
            'Dev Exp App', // The title of the webview
            vscode.ViewColumn.One, // Where to show the webview
            {
                enableScripts: true,
                retainContextWhenHidden: true // Allow JavaScript in the webview
            }
        );
        if(panel){
            const reactAppPath = path.join(context.extensionPath,'client','dist','index.html');
            const htmlContent = fs.readFileSync(reactAppPath, 'utf8');
            panel.webview.html =  htmlContent;
        }
    });
    context.subscriptions.push(disposable);
}
export function deactivate() {}

