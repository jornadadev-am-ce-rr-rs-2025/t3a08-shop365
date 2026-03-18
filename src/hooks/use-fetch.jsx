// baseUrl
export function useFetch(baseUrl = "") {
  // GET , POST

  /** Responsavel para chamadas HTTP com metodo GET */
  async function get(endpoint, config = {}) {
    const response = await fetch(baseUrl + endpoint, config);
    const data = await response.json();

    return data;
  }

  async function post(endpoint, body = undefined) {
    const bodyJson = body ? JSON.stringify(body) : undefined;

    const response = await fetch(baseUrl + endpoint, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: bodyJson,
    });

    const data = await response.json();

    return data;
  }

  return {
    get,
    post,
  };
}
