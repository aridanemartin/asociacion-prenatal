import {foto} from './foto'
import {novedad} from './novedad'
import {pagina} from './pagina'
import {contacto} from './contacto'

export const schemaTypes = [foto, novedad, pagina, contacto]

// Documentos que solo existen una vez (no se pueden crear ni borrar).
export const SINGLETONS = ['contacto']
