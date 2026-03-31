const express = require('express')
const { createClient } = require('@supabase/supabase-js')
const app = express()

const supabase = createClient(
  'https://qqnnwjopqjujynkgsbxl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxbm53am9wcWp1anlua2dzYnhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NTMyNDQsImV4cCI6MjA5MDUyOTI0NH0.PZM1fZrsUY_VPSktyHk8eaJI68diCxxt2uecqEP2mC8'
)

app.use(express.json())
app.use(express.static('.'))

// 读取留言
app.get('/messages', async (req, res) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('id', { ascending: true })
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// 保存留言
app.post('/messages', async (req, res) => {
  const { error } = await supabase
    .from('messages')
    .insert({ name: req.body.name, text: req.body.text })
  if (error) return res.status(500).json({ error: error.message })
  res.json({ ok: true })
})

// 修改留言
app.put('/messages/:id', async (req, res) => {
  const { error } = await supabase
    .from('messages')
    .update({ text: req.body.text })
    .eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ ok: true })
})

// 删除留言
app.delete('/messages/:id', async (req, res) => {
  const { error } = await supabase
    .from('messages')
    .delete()
    .eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ ok: true })
})

app.listen(8080, () => {
  console.log('服务器启动了：http://localhost:8080')
})
