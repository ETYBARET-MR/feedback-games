const API = "/api";
console.error('Resposta não JSON:', text);
throw new Error('Resposta inválida do servidor');

async function fetchJSON(url, options = {}){
    const res = await fetch(url, options);
    if (!res.ok){
    const text = await res.text();
    console.error(`Erro ao acessar ${url}:`, res.status, text);
    throw new Error(`HTTP ${res.status}: ${text.slice(0,150)}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')){
    return res.json();
    }
    const text = await res.text();
    try{ return JSON.parse(text); }catch(e){
    console.error('Resposta não JSON:', text);
    throw new Error('Resposta inválida do servidor');
    }
    }

// CADASTRO
const formCadastro = document.querySelector('#form-cadastro');
formCadastro.addEventListener('submit', async e=>{
e.preventDefault();
const nome = e.target.nome.value.trim();
const email = e.target.email.value.trim();
try{
const json = await fetchJSON(`${API}/usuarios`,{
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({nome,email})
});
if (json.sucesso){
localStorage.setItem('usuario_id', json.usuario.id_usuario);
alert('Usuário cadastrado!');
formCadastro.reset();
carregarFeedbacks();
} else alert('Erro: '+(json.erro||'indefinido'));
}catch(err){
alert('Falha ao cadastrar: '+err.message);
}
});


// FEEDBACK
const formFeedback = document.querySelector('#form-feedback');
formFeedback.addEventListener('submit', async e=>{
e.preventDefault();
const id_usuario = localStorage.getItem('usuario_id');
if (!id_usuario) return alert('Cadastre-se antes de enviar feedback.');
const jogo = e.target.jogo.value.trim();
const comentario = e.target.comentario.value.trim();
try{
const json = await fetchJSON(`${API}/feedbacks`,{
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({id_usuario,jogo,comentario})
});
if (json.sucesso){
alert('Feedback enviado!');
formFeedback.reset();
carregarFeedbacks();
} else alert('Erro: '+(json.erro||'indefinido'));
}catch(err){
alert('Falha ao enviar feedback: '+err.message);
}
});


// LISTAR
async function carregarFeedbacks(){
try{
const feedbacks = await fetchJSON(`${API}/feedbacks`);
const ul = document.getElementById('feedbacks');
ul.innerHTML = '';
(feedbacks||[]).forEach(f=>{
const li = document.createElement('li');
li.innerHTML = `<strong>${escapeHtml(f.usuario||'Usuário')}</strong> sobre <em>${escapeHtml(f.jogo)}</em>: ${escapeHtml(f.comentario)}`;
ul.appendChild(li);
});
}catch(err){
console.error('Erro ao carregar feedbacks:',err);
}
}


function escapeHtml(s){
return (s||'').toString().replace(/[&<>"']/g,c=>({
'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"
}[c]));
}


// inicial
carregarFeedbacks();