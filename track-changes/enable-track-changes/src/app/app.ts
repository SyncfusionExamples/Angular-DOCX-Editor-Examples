import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DocumentEditorContainerComponent,
  DocumentEditorContainerModule,
  ToolbarService,
  RibbonService
} from '@syncfusion/ej2-angular-documenteditor';
import {
  createSpinner,
  showSpinner,
  hideSpinner,
} from '@syncfusion/ej2-angular-popups';
import trackChanges from '../assets/track-changes.json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DocumentEditorContainerModule],
  providers: [ToolbarService, RibbonService],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  @ViewChild('documentEditorContainer')
  public container!: DocumentEditorContainerComponent;

  public onCreated(): void {
    const documentEditor = this.container.documentEditor;
    documentEditor.open(JSON.stringify(trackChanges));
  }

  public fileMenuItems: any = [
    'New',
    'Open',
    {
      text: 'Export',
      id: 'custom_item',
      iconCss: 'e-icons e-export',
      items: [
        { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
        { id: 'docx', text: 'Word Document (*.docx)' },
        { id: 'dotx', text: 'Word Template (*.dotx)' },
        { id: 'text', text: 'Plain Text (*.txt)' },
        { id: 'pdf', text: 'PDF (*.pdf)' },
        { id: 'html', text: 'HyperText Markup Language (*.html)' },
        { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
        { id: 'md', text: 'Markdown (*.md)' },
        { id: 'odt', text: 'OpenDocument Text (*.odt)' },
        { id: 'wordml', text: 'Word XML Document (*.xml)' },
      ],
    },
    'Print',
  ];

  public fileMenuItemClick(args: any): void {
    if (args.item.id) {
      let value: string = args.item.id;
      switch (value) {
        case 'docx':
          this.container.documentEditor.save('Sample', 'Docx');
          break;
        case 'sfdt':
          this.container.documentEditor.save('Sample', 'Sfdt');
          break;
        case 'text':
          this.container.documentEditor.save('Sample', 'Txt');
          break;
        case 'dotx':
          this.container.documentEditor.save('Sample', 'Dotx');
          break;
        case 'pdf':
          this.formatSave('Pdf');
          break;
        case 'html':
          this.formatSave('Html');
          break;
        case 'odt':
          this.formatSave('Odt');
          break;
        case 'md':
          this.formatSave('Md');
          break;
        case 'rtf':
          this.formatSave('Rtf');
          break;
        case 'wordml':
          this.formatSave('Xml');
          break;
      }
    }
  }

  public formatSave(type: string): void {

    const container: HTMLElement | null = document.getElementById('container');
    createSpinner({
        target: container as HTMLElement,
    });

    showSpinner(container as HTMLElement);
    let format: string = type;
    let url = this.container.documentEditor.serviceUrl + 'Export';
    let http = new XMLHttpRequest();
    http.open('POST', url);
    http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    http.responseType = 'blob'; // Set the responseType to 'blob' to handle binary data

    // Prepare data to send
    let sfdt = {
      Content: this.container.documentEditor.serialize(),
      Filename: this.container.documentEditor.documentName,
      Format: '.' + format,
    };

    // Set up event listener for the response
    http.onload = () => {
      if (http.status === 200) {
        // Handle the response blob here
        let responseData = http.response;

        // Create a Blob URL for the response data
        let blobUrl = URL.createObjectURL(responseData);

        // Create a link element and trigger the download
        let downloadLink = document.createElement('a');
        downloadLink.href = blobUrl;
        downloadLink.download =
          "Document" +
          '.' +
          format.toLowerCase();
        document.body.appendChild(downloadLink);
        hideSpinner(container as HTMLElement);
        downloadLink.click();

        // Cleanup: Remove the link and revoke the Blob URL
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(blobUrl);
      } else {
        // Handle errors
        console.error('Request failed with status:', http.status);
        hideSpinner(container as HTMLElement);
      }
    };

    // Send the request with JSON.stringify(sfdt) as the request body
    http.send(JSON.stringify(sfdt));
  }
}
