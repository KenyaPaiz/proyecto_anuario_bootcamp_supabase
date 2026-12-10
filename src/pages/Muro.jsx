import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { obtenerMensajes, crearMensaje } from '../services/mensaje.js'
import TarjetaMensaje from '../components/TarjetaMensaje.jsx'
import Mensaje from '../components/Mensaje.jsx'


// 🗑️ Borra esto cuando tengas los datos reales
const mensajeDeEjemplo = {
    id: 0,
    autor: 'Estudiante de ejemplo',
    contenido: 'Este mensaje es falso: cuando conectes Supabase, aquí van los de la base de datos.',
    created_at: new Date().toISOString(),
}

export default function Muro() {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({ defaultValues: { autor: '', contenido: '' } })

    const [mensajes, setMensajes] = useState([])
    const [error, setError] = useState(null)
    const [aviso, setAviso] = useState(null)

    const largo = watch('contenido')?.length ?? 0

    useEffect(() => {
        obtenerMensajes()
            .then((data) => setMensajes(data))
            .catch((err) => setError(err.message))
    }, [])

    async function onSubmit(datos) {
        try {
            const nuevo = await crearMensaje({
                autor: datos.autor.trim(),
                contenido: datos.contenido.trim(),
            })
            console.log(nuevo)
            setMensajes([nuevo, ...mensajes])
            setAviso({ tipo: 'exito', texto: '¡Mensaje publicado en el anuario!' })
            reset()
        } catch (err) {
            console.log(err)
            setAviso({ tipo: 'error', texto: `No se pudo publicar: ${err.message}` })
        }
    }

    return (
        <>
            <div className="encabezado">
                <h1>Muro del Anuario</h1>
                <p>Deja un mensaje para tus compañeros. Se guarda en Supabase.</p>
            </div>

            {aviso && <Mensaje tipo={aviso.tipo} texto={aviso.texto} />}

            <form className="formulario tarjeta" onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor="autor">Tu nombre</label>
                    <input
                        id="autor"
                        placeholder="Ej. Ana"
                        {...register('autor', {
                            validate: (v) => v.trim() !== '' || 'Escribe tu nombre',
                            maxLength: { value: 50, message: 'Máximo 50 caracteres' },
                        })}
                    />
                    {errors.autor && <span className="error-campo">{errors.autor.message}</span>}
                </div>

                <div className="campo">
                    <label htmlFor="contenido">Tu mensaje</label>
                    <textarea
                        id="contenido"
                        placeholder="Lo que más me llevo del bootcamp es..."
                        {...register('contenido', {
                            validate: (v) => v.trim() !== '' || 'El mensaje no puede ir vacío',
                            maxLength: { value: 280, message: 'Máximo 280 caracteres' },
                        })}
                    />
                    <div className="contador">{largo} / 280</div>
                    {errors.contenido && <span className="error-campo">{errors.contenido.message}</span>}
                </div>

                <button className="boton" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Publicando...' : 'Publicar mensaje'}
                </button>
            </form>

            {error && <Mensaje tipo="error" texto={error} />}
            {!error && mensajes.length === 0 && (
                <Mensaje tipo="info" texto="Todavía no hay mensajes. ¡Sé el primero!" />
            )}

            <section className="lista">
                {mensajes.map((mensaje) => (
                    <TarjetaMensaje key={mensaje.id} mensaje={mensaje} />
                ))}
            </section>
        </>
    )
}
