
import { supabase } from '../lib/supabaseClient'

export async function obtenerMensajes() {
    /* const response = axios.get("/rest/v1/mensajes")
    return response */

    // SELECT * FROM mensajes
    const { data, error } = await supabase
        .from('mensajes') //tabla vas a trabajar
        .select('*') //leer/obtener datos
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

export async function crearMensaje(nuevoMensaje) {
    // INSERT INTO mensajes (autor, contenido) VALUES ('Kenia', 'Llegamos a la meta');
    const { data, error } = await supabase
        .from('mensajes')
        .insert(nuevoMensaje)
        .select()
        .single()

    if (error) throw error
    return data
}

// 3. Borrar un mensaje propio
export async function eliminarMensaje(id) {
    // TODO
}
