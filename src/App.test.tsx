import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  aboutService,
  categoryService,
  messageService,
  professionalSkillService,
  projectService,
  serviceOfferService,
  technicalSkillService,
} from '@/api'
import { snapshot } from '@/data'
import App from './App'

const page = <T,>(data: T[]) => ({
  data,
  pagination: {
    total: data.length,
    page: 1,
    pageSize: 200,
    nextCursor: '',
    pageCount: 1,
  },
})

const offline = () => Promise.reject(new Error('sin conexión'))

const visit = (path: string) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

beforeEach(() => {
  visit('/')
  for (const service of [
    aboutService,
    categoryService,
    professionalSkillService,
    projectService,
    serviceOfferService,
    technicalSkillService,
  ]) {
    vi.spyOn(service, 'findAll').mockImplementation(offline)
  }
})

const section = (name: string) => screen.findByRole('region', { name })

describe('contenido', () => {
  it('muestra la copia incluida aunque la API no responda', async () => {
    render(<App />)
    const projects = await section('Proyectos')
    expect(within(projects).getAllByRole('article')).toHaveLength(
      snapshot.projects.length
    )
  })

  it('reemplaza la copia con lo que devuelve la API', async () => {
    vi.spyOn(projectService, 'findAll').mockResolvedValue(
      page([{ ...snapshot.projects[0], id: 'nuevo', title: 'Proyecto nuevo' }])
    )
    render(<App />)
    expect(
      await screen.findByRole('heading', { name: 'Proyecto nuevo' })
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Tash' })).toBeNull()
  })

  it('muestra los servicios que devuelve la API, en su idioma', async () => {
    vi.spyOn(serviceOfferService, 'findAll').mockResolvedValue(
      page([
        {
          ...snapshot.services[0],
          id: 'nuevo',
          name: { es: 'Consultoría', en: 'Consulting' },
          description: { es: 'Te asesoro', en: 'I advise you' },
        },
      ])
    )
    render(<App />)
    expect(await screen.findByText('Consultoría')).toBeInTheDocument()
    expect(screen.getByText('Te asesoro')).toBeInTheDocument()
    expect(screen.queryByText('Desarrollo web')).toBeNull()
    await userEvent.click(
      screen.getByRole('button', { name: 'Switch to English' })
    )
    expect(screen.getByText('Consulting')).toBeInTheDocument()
    expect(screen.getByText('I advise you')).toBeInTheDocument()
  })

  it('pide todas las entradas con los parámetros del SDK', async () => {
    const findAll = vi.spyOn(projectService, 'findAll')
    render(<App />)
    await section('Proyectos')
    expect(findAll).toHaveBeenCalledWith({
      config: { params: { page: 1, pageSize: 200 } },
    })
  })

  describe('habilidades técnicas', () => {
    const [base] = snapshot.technical
    const [backend, frontend] = snapshot.categories

    beforeEach(() => {
      vi.spyOn(categoryService, 'findAll').mockResolvedValue(
        page([backend, frontend])
      )
    })

    it('empieza en la primera categoría y la API aplica el filtro', async () => {
      const findAll = vi
        .spyOn(technicalSkillService, 'findAll')
        .mockImplementation(({ config } = {}) =>
          Promise.resolve(
            page([{ ...base, name: `Filtro ${config?.params.category}` }])
          )
        )
      render(<App />)
      const skills = await section('Habilidades')
      await within(skills).findByText(`Filtro ${backend.id}`)
      await userEvent.click(within(skills).getByText('Frontend'))
      await within(skills).findByText(`Filtro ${frontend.id}`)
      expect(
        findAll.mock.calls.map(([params]) => params?.config?.params)
      ).toEqual([
        { page: 1, pageSize: 200, category: backend.id },
        { page: 1, pageSize: 200, category: frontend.id },
      ])
    })

    it('en "Todas" pide otra página con nextCursor al llegar al final', async () => {
      const LAST_ID = '665f1c2ab7e4d3a1c0f9e812'
      const observed: (() => void)[] = []
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          constructor(
            private readonly notify: (entries: object[]) => void,
            private readonly options: { root?: Element }
          ) {}
          observe() {
            if (this.options.root) {
              observed.push(() => this.notify([{ isIntersecting: true }]))
            }
          }
          disconnect() {}
        }
      )
      const findAll = vi
        .spyOn(technicalSkillService, 'findAll')
        .mockImplementation(({ config } = {}) => {
          const current = config?.params.nextCursor ? '2' : '1'
          const { pagination } = page([])
          return Promise.resolve({
            data: [{ ...base, id: current, name: `Habilidad ${current}` }],
            pagination: {
              ...pagination,
              nextCursor: current === '1' ? LAST_ID : '',
            },
          })
        })
      render(<App />)
      const skills = await section('Habilidades')
      await userEvent.click(within(skills).getByText('Todas'))
      const box = within(
        within(skills).getByRole('region', {
          name: 'Todas las habilidades técnicas',
        })
      )
      await box.findByText('Habilidad 1')
      expect(findAll).toHaveBeenLastCalledWith({
        config: { params: { pageSize: 12 } },
      })

      act(() => observed.at(-1)?.())
      await box.findByText('Habilidad 2')
      expect(box.getByText('Habilidad 1')).toBeInTheDocument()
      expect(findAll).toHaveBeenLastCalledWith({
        config: { params: { pageSize: 12, nextCursor: LAST_ID } },
      })
      expect(observed).toHaveLength(1)
      vi.unstubAllGlobals()
    })
  })

  it('muestra las categorías en el orden de la API y en su idioma', async () => {
    const [base] = snapshot.categories
    vi.spyOn(categoryService, 'findAll').mockResolvedValue(
      page([
        { ...base, id: 'b', name: { es: 'Móvil', en: 'Mobile' } },
        { ...base, id: 'a', name: { es: 'Diseño', en: 'Design' } },
      ])
    )
    render(<App />)
    const filter = await screen.findByRole('group', { name: /Filtrar/ })
    await within(filter).findByText('Móvil')
    const labels = () =>
      within(filter)
        .getAllByRole('button')
        .map((button) => button.textContent)
    expect(labels()).toEqual(['Móvil', 'Diseño', 'Todas'])
    await userEvent.click(
      screen.getByRole('button', { name: 'Switch to English' })
    )
    expect(labels()).toEqual(['Mobile', 'Design', 'All'])
  })

  it('sin API, el filtro funciona con la copia incluida', async () => {
    render(<App />)
    const skills = await section('Habilidades')
    expect(within(skills).getByText('Java')).toBeInTheDocument()
    await userEvent.click(within(skills).getByText('Base de datos'))
    await waitFor(() => expect(within(skills).queryByText('Java')).toBeNull(), {
      timeout: 4000,
    })
    expect(within(skills).getByText('Oracle')).toBeInTheDocument()
  })

  it('cada habilidad incluida tiene logotipo y categoría', () => {
    expect(snapshot.technical).toHaveLength(40)
    expect(
      snapshot.technical.filter(({ image, category }) => !image || !category)
    ).toEqual([])
  })

  it('muestra el periodo de cada proyecto', async () => {
    render(<App />)
    const projects = await section('Proyectos')
    const tash = within(projects)
      .getByRole('heading', { name: 'Tash' })
      .closest('article')
    expect(tash).toHaveTextContent('Ene 2026 – May 2026')
  })

  it('muestra en que experiencia se hizo cada proyecto', async () => {
    render(<App />)
    const projects = await section('Proyectos')
    const card = within(projects)
      .getByRole('heading', { name: 'YupiMaps' })
      .closest('article')
    expect(card).toHaveTextContent('Web Developer · BetaCode')
  })

  it('abre el detalle del proyecto con la descripción completa', async () => {
    render(<App />)
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ver detalle de YupiMaps' })
    )
    const dialog = screen.getByRole('dialog', { name: 'YupiMaps' })
    const project = snapshot.projects.find(({ title }) => title === 'YupiMaps')
    expect(
      within(dialog).getByText(project!.description.es)
    ).toBeInTheDocument()
    expect(
      within(within(dialog).getByRole('list', { name: 'Tecnologías' }))
        .getAllByRole('listitem')
        .map((item) => item.textContent)
    ).toEqual(['React', 'Strapi', 'PostgreSQL'])
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cerrar' })
    )
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('muestra una sola vez el mes si empieza y termina en el mismo', async () => {
    vi.spyOn(aboutService, 'findAll').mockResolvedValue(
      page([{ ...snapshot.about[0], from: '2025-08-01', to: '2025-08-31' }])
    )
    render(<App />)
    const about = await section('Experiencia')
    const date = await within(about).findByText('Ago 2025')
    expect(date.closest('article')?.querySelectorAll('time')).toHaveLength(1)
  })

  it('muestra primero el trabajo actual', async () => {
    render(<App />)
    const about = await section('Experiencia')
    const [first] = within(about).getAllByRole('article')
    expect(first).toHaveTextContent('ABC Bilingual School')
    expect(first).toHaveTextContent('Oct 2026 – Actualidad')
  })

  it('ordena la experiencia de la más reciente a la más antigua', async () => {
    render(<App />)
    const about = await section('Experiencia')
    expect(
      within(about)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent)
    ).toEqual([
      'Full Stack Engineer · ABC Bilingual School',
      'Full Stack Developer (horas sociales) · Fundación Quintanilla Amaya',
      'Instructor de Programación Avanzada (Spring Boot) y Bases de Datos · UCA',
      'Web Developer · BetaCode',
      'Ingeniería Informática · UCA',
    ])
  })

  it('con más de 7, oculta la experiencia anterior hasta que se pide', async () => {
    const [base] = snapshot.about
    vi.spyOn(aboutService, 'findAll').mockResolvedValue(
      page(Array.from({ length: 9 }, (_, i) => ({ ...base, id: `${i}` })))
    )
    render(<App />)
    const about = await section('Experiencia')
    await userEvent.click(
      await within(about).findByText(/Ver experiencia anterior/)
    )
    expect(within(about).getAllByRole('article')).toHaveLength(9)
  })
})

describe('navegación', () => {
  it('al entrar a /projects baja a esa sección', async () => {
    visit('/projects')
    render(<App />)
    await section('Proyectos')
    const scroll = vi.mocked(Element.prototype.scrollIntoView)
    expect(scroll.mock.contexts).toContain(document.getElementById('projects'))
  })

  it('una ruta desconocida vuelve al inicio', async () => {
    visit('/no-existe')
    render(<App />)
    await section('Proyectos')
    expect(window.location.pathname).toBe('/')
  })
})

describe('tema', () => {
  it('cambia entre oscuro y claro y solo recuerda lo que se elige', async () => {
    render(<App />)
    await screen.findByRole('button', { name: 'Cambiar a modo claro' })
    expect(localStorage.getItem('theme')).toBeNull()
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cambiar a modo claro' })
    )
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(localStorage.getItem('theme')).toBe('light')
    expect(
      screen.getByRole('button', { name: 'Cambiar a modo oscuro' })
    ).toBeInTheDocument()
  })
})

describe('idioma', () => {
  it('traduce la interfaz y el contenido, y lo recuerda', async () => {
    render(<App />)
    await userEvent.click(
      await screen.findByRole('button', { name: 'Switch to English' })
    )

    const experience = await section('Experience')
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(localStorage.getItem('language')).toBe('en')
    expect(screen.getByText('Teamwork')).toBeInTheDocument()
    expect(screen.queryByText('Trabajo en equipo')).toBeNull()
    expect(within(experience).getAllByText('Present')[0]).toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('button', { name: 'Cambiar a español' })
    )
    expect(screen.getByText('Trabajo en equipo')).toBeInTheDocument()
  })
})

describe('periodo de la experiencia', () => {
  const [base] = snapshot.about

  it('muestra desde y hasta, en el orden que devuelve la API', async () => {
    vi.spyOn(aboutService, 'findAll').mockResolvedValue(
      page([
        { ...base, id: 'a', from: '2026-02-01', to: '2026-04-30' },
        { ...base, id: 'b', from: '2020-01-01', to: null },
      ])
    )
    render(<App />)
    await screen.findByText('Abr 2026')
    const [first, second] = within(await section('Experiencia')).getAllByRole(
      'article'
    )
    expect(first).toHaveTextContent('Feb 2026 – Abr 2026')
    expect(second).toHaveTextContent('Ene 2020 – Actualidad')
  })
})

describe('formulario de contacto', () => {
  const fill = async (message: string) => {
    await userEvent.type(await screen.findByLabelText('Nombre'), 'Ana')
    await userEvent.type(screen.getByLabelText('Apellido'), 'Paz')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@correo.com')
    await userEvent.type(screen.getByLabelText('Teléfono'), '+503 7000-0000')
    await userEvent.type(screen.getByLabelText('Mensaje'), message)
    await userEvent.click(screen.getByText('Enviar mensaje'))
  }

  it('acepta preguntas y signos en el mensaje', async () => {
    const create = vi
      .spyOn(messageService, 'create')
      .mockResolvedValue({} as never)
    render(<App />)
    await fill('¿Cuánto cuesta una web? ¡Gracias!')
    await waitFor(() => expect(create).toHaveBeenCalledOnce())
    expect(create.mock.calls[0][0]).toMatchObject({
      message: '¿Cuánto cuesta una web? ¡Gracias!',
      language: 'es',
    })
    expect(
      await screen.findByText('Mensaje enviado correctamente')
    ).toBeInTheDocument()
  })

  it('no envía datos inválidos', async () => {
    const create = vi.spyOn(messageService, 'create')
    render(<App />)
    await fill('corto')
    expect(await screen.findByText('Mínimo 20 caracteres')).toBeInTheDocument()
    expect(create).not.toHaveBeenCalled()
  })

  it('si falla el envío, conserva el mensaje y ofrece WhatsApp', async () => {
    vi.spyOn(messageService, 'create').mockImplementation(offline)
    render(<App />)
    await fill('Necesito una tienda en línea')
    const link = await screen.findByRole('link', {
      name: 'Enviarlo por WhatsApp',
    })
    expect(link).toHaveAttribute('href', expect.stringContaining('tienda'))
    expect(screen.getByLabelText('Mensaje')).toHaveValue(
      'Necesito una tienda en línea'
    )
  })
})
