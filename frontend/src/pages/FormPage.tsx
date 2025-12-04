import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createItem, getItem, updateItem } from '../services/api'
import { Item } from '../types'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

export default function FormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState<boolean>(!!id)
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const Schema = z.object({
    title: z.string().min(1, 'Le titre est requis'),
    city: z.string().min(1, 'La ville est requise'),
    price: z.coerce.number({ invalid_type_error: 'Prix invalide' }).nonnegative('Le prix doit être positif'),
    surface: z
      .union([z.literal(''), z.coerce.number({ invalid_type_error: 'Surface invalide' }).nonnegative('Surface positive')])
      .transform((v: unknown) => (v === '' ? undefined : v))
      .optional(),
    image: z
      .union([z.literal(''), z.string().url('URL non valide')])
      .transform((v) => (v === '' ? undefined : v))
      .optional()
  })

  type FormValues = z.infer<typeof Schema>

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(Schema),
    defaultValues: { title: '', city: '', price: 0 as any, surface: '' as any, image: '' as any }
  })

  useEffect(() => {
    if (!id) return
    (async () => {
      try {
        setLoading(true)
        const it = await getItem(id)
        setValue('title', it.title)
        setValue('city', it.city)
        setValue('price', it.price as any)
        setValue('surface', (it.surface ?? '') as any)
        setValue('image', (it.image ?? '') as any)
      } catch (e: any) {
        setError(e?.message || 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  const onSubmit = handleSubmit(async (values) => {
    setError(null)
    const payload: Omit<Item, 'id'> = {
      title: values.title,
      city: values.city,
      price: values.price as number,
      surface: (values.surface as unknown as number | undefined),
      image: values.image as unknown as string | undefined
    }
    try {
      setSubmitting(true)
      if (id) {
        await updateItem(id, payload)
      } else {
        await createItem(payload)
      }
      navigate('/')
    } catch (e: any) {
      setError(e?.message || 'Erreur lors de l\'enregistrement')
    } finally {
      setSubmitting(false)
    }
  })

  return (
    <form onSubmit={onSubmit} className="form form-centered">
      {loading && <p>Chargement...</p>}
      {!loading && error && <p role="alert">{error}</p>}
      <label>
        Titre
        <input {...register('title')} aria-invalid={!!errors.title} />
        {errors.title && <small role="alert">{errors.title.message}</small>}
      </label>
      <label>
        Ville
        <input {...register('city')} aria-invalid={!!errors.city} />
        {errors.city && <small role="alert">{errors.city.message}</small>}
      </label>
      <label>
        Prix
        <input type="number" {...register('price')} aria-invalid={!!errors.price} />
        {errors.price && <small role="alert">{errors.price.message}</small>}
      </label>
      <label>
        Surface
        <input type="number" {...register('surface')} aria-invalid={!!errors.surface} />
        {errors.surface && <small role="alert">{errors.surface.message}</small>}
      </label>
      <label>
        Image (URL)
        <input type="url" placeholder="https://…" {...register('image')} aria-invalid={!!errors.image} />
        {errors.image && <small role="alert">{errors.image.message}</small>}
      </label>
      <button type="submit" disabled={submitting}>{submitting ? 'Enregistrement...' : 'Ajouter'}</button>
    </form>
  )
}
