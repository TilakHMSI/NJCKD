import {
    FormControl,
    FormGroup
} from "@angular/forms";
import {
    MagicServices
} from "@magic-xpa/angular";
export enum MgControlName {
    List = "List",
        btnexit = "btnexit",
        Table5 = "Table5",
        Column6 = "Column6",
        MTOCD = "MTOCD",
        Column7 = "Column7",
        ModelName = "ModelName",
}
export enum MgCustomProperties {}
export var
    MgDisplayedColumns = [
        'Column6',
        'Column7',
    ];

export class MgFormControlsAccessor {
    constructor(private fg: FormGroup, private magicServices: MagicServices) {}

    get MTOCD(): FormControl {
        return this.getTableChildFormControl(MgControlName.MTOCD);
    }

    get ModelName(): FormControl {
        return this.getTableChildFormControl(MgControlName.ModelName);
    }

    getTableChildFormControl(name: MgControlName): FormControl {
        return this.magicServices.mgAccessorService.getFormGroupByRow(this.magicServices.tableService.getSelectedRow()).controls[name] as FormControl;
    }
}