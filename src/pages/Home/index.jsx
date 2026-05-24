import './style.css'
import Delete from '../../assets/delete.png'

function Home() {

  const users = [{
    id: '21312dsjdgs6372',
    name: 'Maria',
    age: 33,
    email: 'maria@email.com'
  },
  {
    id: '23249712498dhb',
    name: 'Jose',
    age: 35,
    email: 'jose@email.com'
  }
  ]

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder='Nome' name='nome' type='text' />
        <input placeholder='Idade' name='idade' type='number' />
        <input placeholder='Email' name='email' type='email' />
        <button type='button'>Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button>
            <img src={Delete} alt="deletar usuário" className='deletebutton' />
          </button>
        </div>
      ))}


    </div>
  )
}

export default Home
