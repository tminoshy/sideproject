/**
 * fetchModel - Lấy dữ liệu JSON từ backend.
 * @param {string} url  Đường dẫn tương đối, vd "/user/list"
 * @returns Promise<data>
 */
const BASE = "http://localhost:8080";

function fetchModel(url) {
  return fetch(BASE + url, { credentials: "include" }).then((res) => res.json());
}

export default fetchModel;
