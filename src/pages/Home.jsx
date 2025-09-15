import { Link } from 'react-router-dom'

export default function Home() {
  const users = [1, 2, 3, 4, 5] // Example user IDs

  return (
    <section>
      <h2>Users</h2>
      <ul>
        {users.map(id => (
          <li key={id}>
            <Link to={`/user/${id}`}>View User {id}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
