
# Список обязательных условий для организации игрового портала со вложенностью на сервере Apache

# 1
В провайдере для роутера нужно указать basename, чтобы пути не ломались
```js
 return (
    <BrowserRouter basename="/spa/avitinsta">
      <div className={`app ${visible ? "app--visible" : ""}`}>
        <AppRouter />
      </div>
    </BrowserRouter>
  );
```

# 2
В vite.config.ts обязательно чтобы пути чанков у билда не ломались
```bash
export default defineConfig({
  base: "/spa/avitinsta/",
  ...
```

# 3
Чтобы пути к ресурсам не ломались бери из переменной vite
```js
<img src={`${import.meta.env.BASE_URL}icons/icon.png`} alt="icon" />

<svg className="w-[55px] h-[55px]">
    <use xlinkHref={`${import.meta.env.BASE_URL}icons/sprite/sprite.svg#back`} />
</svg>
```

# 4
Для apache нужен вот такой .htaccess
```bash
RewriteEngine On

# Игнорируем реальные файлы и папки
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d

# Игнорируем статические ассеты Vite
RewriteCond %{REQUEST_URI} !^/spa/avitinsta/assets/
RewriteCond %{REQUEST_URI} !^/spa/avitinsta/static/

# Всё остальное → index.html (SPA fallback)
RewriteRule ^ /spa/avitinsta/index.html [L]

```


