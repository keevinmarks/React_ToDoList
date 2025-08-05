export type PropsItem = {
    id:number;
    label:string;
    checked:boolean;
    deleteItem: (id:number) => void;
    newChecked: (id:number) => void;
}