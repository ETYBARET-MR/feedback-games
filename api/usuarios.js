import { createClient } from "@supabase/supabase-js";


const supabase = createClient(
process.env.SUPABASE_URL,
process.env.SUPABASE_KEY
);


export default async function handler(req, res){
if (req.method !== 'POST') return res.status(405).json({erro:'Método não permitido'});


const { nome, email } = req.body || {};
if (!nome || !email) return res.status(400).json({sucesso:false,erro:'nome e email obrigatórios'});


const { data, error } = await supabase
.from('usuarios')
.insert([{ nome, email }])
.select()
.single();


if (error) return res.status(500).json({sucesso:false,erro:error.message});
return res.json({sucesso:true,usuario:data});
}