import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Inicializa o cliente Supabase usando as variáveis de ambiente do .env
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
)

// Define os produtos monitorados e a cor de cada linha no gráfico
const PRODUCTS = [
  { id: '1', color: '#6366f1' },
  { id: '2', color: '#22c55e' },
  { id: '3', color: '#f59e0b' },
]

// Opções de filtro de período — label exibido no botão e quantidade de horas
const FILTERS = [
  { label: '1h', hours: 1 },
  { label: '6h', hours: 6 },
  { label: '24h', hours: 24 },
  { label: '7d', hours: 168 },
]

export default function App() {
  // chartData: array de objetos com { time, p1, p2, p3 } — um por horário coletado
  const [chartData, setChartData] = useState([])

  // names: mapeia "p1" -> nome do produto, usado no tooltip e na legenda
  const [names, setNames] = useState({})

  // activeFilter: quantidade de horas do período selecionado (padrão: últimas 24h)
  const [activeFilter, setActiveFilter] = useState(24)

  useEffect(() => {
    async function fetchData() {
      // Calcula o timestamp de corte com base no filtro ativo
      const since = new Date(Date.now() - activeFilter * 60 * 60 * 1000).toISOString()

      // Busca apenas os registros dentro do período selecionado, ordenados por data
      const { data: rows } = await supabase
        .from('price_history')
        .select('*')
        .in('product_id', ['1', '2', '3'])
        .gte('captured_at', since)
        .order('captured_at', { ascending: true })

      if (!rows) return

      const nameMap = {}
      const timeMap = {}

      rows.forEach(r => {
        // Formata o timestamp pra exibir só o horário no eixo X
        const d = new Date(r.captured_at)
        const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

        // Agrupa por horário: cada entrada do gráfico tem os preços dos 3 produtos naquele momento
        if (!timeMap[time]) timeMap[time] = { time }
        timeMap[time][`p${r.product_id}`] = r.price

        // Salva o nome abreviado do produto (3 primeiras palavras)
        nameMap[`p${r.product_id}`] = r.product_name?.split(' ').slice(0, 3).join(' ')
      })

      setNames(nameMap)
      // Converte o objeto de horários em array pra o Recharts consumir
      setChartData(Object.values(timeMap))
    }
    fetchData()
  }, [activeFilter]) // Re-busca no Supabase sempre que o filtro mudar

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      color: '#f1f5f9',
      fontFamily: 'Inter, sans-serif',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>📈 Price Tracker</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Histórico de preços em tempo real</p>

      {/* Botões de filtro de período */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {FILTERS.map(f => (
          <button
            key={f.hours}
            onClick={() => setActiveFilter(f.hours)}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              background: activeFilter === f.hours ? '#6366f1' : '#1e293b',
              color: activeFilter === f.hours ? '#fff' : '#94a3b8',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        padding: '1.5rem',
      }}>
        {/* ResponsiveContainer faz o gráfico se adaptar ao tamanho da tela */}
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 12 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 12 }} domain={['auto', 'auto']} />

            {/* Tooltip customizado com tema escuro */}
            <Tooltip
              contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              labelStyle={{ color: '#94a3b8' }}
              formatter={(v, key) => [`$${v}`, names[key] || key]}
            />

            {/* Legenda usando o nome real do produto em vez da chave p1/p2/p3 */}
            <Legend formatter={(key) => names[key] || key} />

            {/* Renderiza uma linha por produto com sua cor definida no array PRODUCTS */}
            {PRODUCTS.map(p => (
              <Line
                key={p.id}
                type="monotone"
                dataKey={`p${p.id}`}
                stroke={p.color}
                dot={false}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}