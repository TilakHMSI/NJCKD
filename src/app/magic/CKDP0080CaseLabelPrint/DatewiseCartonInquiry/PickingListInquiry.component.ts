import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import {
  MgFormControlsAccessor,
  MgControlName,
  MgCustomProperties,
  MgDisplayedColumns
} from './PickingListInquiry.mg.controls.g';

import {
  BaseMatTableMagicComponent,
  matMagicProviders
} from '@magic-xpa/angular-material-core';

@Component({
  selector:
    'mga-CKDP0080CaseLabelPrint_DatewiseCartonInquiry_PickingListInquiry',
  providers: [...matMagicProviders],
  standalone: false,
  templateUrl: './PickingListInquiry.component.html',
  styleUrls: ['./PickingListInquiry.component.css'],
})
export class PickingListInquiry extends BaseMatTableMagicComponent {

  mgc = MgControlName;
  mgcp = MgCustomProperties;
  mgdp = MgDisplayedColumns;

  mgfc!: MgFormControlsAccessor;

  override displayedColumns = this.mgdp;
  override ngOnInit(): void {
    super.ngOnInit();
    const group: FormGroup = this.screenFormGroup;
    (group.controls['vBlob64base'] as FormControl).registerOnChange(this.OnChange.bind(this));
    (group.controls['vBlob64base1'] as FormControl).registerOnChange(this.OnChange.bind(this));

  }

  OnChange() {
    if (
      this.mg.getValue('vBlob64base') !== undefined &&
      this.mg.getValue('vBlob64base') !== null
    ) {
      this.downloadblb2();

    }
    if (
      this.mg.getValue('vBlob64base1') !== undefined &&
      this.mg.getValue('vBlob64base1') !== null
    ) {
      this.downloadblb1();

    }
  }
  downloadblb1() {
    const base64 = this.mg.getValue('vBlob64base1');
    if (base64 !== undefined || base64 !== null) {
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const binLb2 = new window.Blob([byteArray]);
      if (binLb2.size !== 0) {
        const downloadlink = document.createElement('a');
        const filename1 = this.mg.getValue(this.mgc.vFileName1);
        const linkSource = window.URL.createObjectURL(binLb2);

        downloadlink.href = linkSource;
        downloadlink.download = filename1;
        downloadlink.click();
        window.URL.revokeObjectURL(linkSource);
      }
    }

  }
  downloadblb2() {
    const base64 = this.mg.getValue('vBlob64base');
    if (base64 !== undefined || base64 !== null) {
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const binLb2 = new window.Blob([byteArray]);
      if (binLb2.size !== 0) {
        const downloadlink = document.createElement('a');
        const filename = this.mg.getValue(this.mgc.vFileName);
        const linkSource = window.URL.createObjectURL(binLb2);

        downloadlink.href = linkSource;
        downloadlink.download = filename;
        downloadlink.click();
        window.URL.revokeObjectURL(linkSource);
      }
    }

  }
}