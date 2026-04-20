# State and Props Lab

## Deskripsi
Project ini merupakan latihan React untuk memahami konsep:

- State dengan useState
- Props
- Passing props antar komponen
- Lifting State Up

Project dibuat menggunakan React.

---

## Fitur

### 1. Counter dengan State
Counter dapat:

- Increment (+)
- Decrement (-)

Menggunakan:

```javascript
useState()
```

---

### 2. Greeting dengan Props

Menampilkan greeting berdasarkan props.

Contoh:

```javascript
<Greeting name="Alice" />
<Greeting name="Bob" />
```

Output:

```text
Hello, Alice!
Hello, Bob!
```

---

### 3. State sebagai Props

Counter menerima props:

```javascript
label="My Counter"
```

Output:

```text
My Counter: 0
```

---

### 4. Lifting State Up

Nilai counter dibagikan ke komponen Display melalui parent component.

Output:

```text
The counter value is: 0
```

---

## Struktur File

```text
src/
├── App.js
├── Counter.js
├── Greeting.js
├── Display.js
└── index.js
```

---

## Cara Menjalankan Project

Install dependency:

```bash
npm install
```

Menjalankan project:

```bash
npm start
```

Buka browser:

```text
http://localhost:3000
```

---

## Hasil Validasi

- Counter naik/turun ✔
- Props bekerja ✔
- State bekerja ✔
- Lifting State Up berjalan ✔
- UI update otomatis ✔

---

## Teknologi

- React
- JavaScript
- Node.js
- Create React App

---

## Author

Yuna