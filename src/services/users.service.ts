export type RandomUser = {
  id: string;
  nome: string;
  email: string;
  cidade: string;
  pais: string;
  foto: string;
};

type ApiUser = {
  login: { uuid: string };
  name: { first: string; last: string };
  email: string;
  location: { city: string; country: string };
  picture: { large: string };
};

type ApiResponse = {
  results: ApiUser[];
};

const BASE_URL = "https://randomuser.me/api";

function mapUser(raw: ApiUser): RandomUser {
  return {
    id: raw.login.uuid,
    nome: `${raw.name.first} ${raw.name.last}`,
    email: raw.email,
    cidade: raw.location.city,
    pais: raw.location.country,
    foto: raw.picture.large,
  };
}

export async function getUsers(
  count = 12,
  signal?: AbortSignal,
): Promise<RandomUser[]> {
  const params = new URLSearchParams({
    results: String(count),
    nat: "br,us,gb,fr,de",
    inc: "login,name,email,location,picture",
  });

  try {
    const response = await fetch(`${BASE_URL}/?${params}`, { signal });

    if (!response.ok) {
      throw new Error(`Falha ao buscar usuários (${response.status})`);
    }

    const data: ApiResponse = await response.json();
    return data.results.map(mapUser);
  } catch (err) {
    console.error(err);
    throw err;
  }
}
