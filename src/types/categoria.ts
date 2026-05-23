export interface ICategory { // Importante: el 'export' debe estar presente
    id: number;
    eliminado: boolean;
    createdAt: string;
    nombre: string;
    descripcion: string;
}