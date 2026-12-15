import { Component, ViewChild, AfterViewInit } from '@angular/core';

import {
    DocumentEditorContainerModule,
    DocumentEditorContainerComponent,
    ToolbarService,
    RibbonService
} from '@syncfusion/ej2-angular-documenteditor';

import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [DocumentEditorContainerModule],
    template: `
    <!-- Use the following service URL only for demo purposes -->
    <ejs-documenteditorcontainer
        #container
        serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
        height="590px"
        style="width:100%;display:block"
        [enableToolbar]="true"
        [toolbarMode]="'Ribbon'">
    </ejs-documenteditorcontainer>
`,
    providers: [ToolbarService, RibbonService]
})

export class App implements AfterViewInit {

  @ViewChild('container')
  public container!: DocumentEditorContainerComponent;

  public ngAfterViewInit(): void {
    setTimeout(() => {
        if (this.container?.documentEditor) {
            this.container.documentEditor.documentName = 'WebMCP Tool Demo';
            WebMcp.register(this.container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(this.container.documentEditor).map(t => t.name) });
        }
        document.title = 'WebMCP Tool Demo - DocumentEditorContainer';
    });
  }
}
