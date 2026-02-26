Ok Huy 👍 anh hướng dẫn tạo **Auth cho Laravel API trong Docker** theo cách chuẩn, gọn, đúng bài CRUDSI luôn.

Anh khuyên dùng:

👉 **Laravel Sanctum**
(vì nhẹ, chuẩn REST, dễ dùng với Swagger)

---

# 🎯 Mục tiêu

* Đăng ký
* Đăng nhập
* Lấy user hiện tại
* Logout
* Dùng Bearer Token

---

# ✅ Bước 1: Cài Sanctum

Vào container:

```bash
docker exec -it laravel_app bash
```

Cài package:

```bash
composer require laravel/sanctum
```

Publish config + migration:

```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

Chạy migrate:

```bash
php artisan migrate
```

---

# ✅ Bước 2: Thêm Sanctum middleware

Mở file:

```
app/Http/Kernel.php
```

Trong group `api` thêm:

```php
\Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
```

(Nếu Laravel 11 thì cấu hình hơi khác, anh chỉnh cho nếu cần.)

---

# ✅ Bước 3: Thêm HasApiTokens vào User model

Mở:

```
app/Models/User.php
```

Thêm:

```php
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
}
```

---

# ✅ Bước 4: Tạo AuthController

```bash
php artisan make:controller AuthController
```

---

# ✅ Bước 5: Viết API Auth

```php
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    public function login(Request $request)
    {
        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    public function me()
    {
        return response()->json(Auth::user());
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out']);
    }
}
```

---

# ✅ Bước 6: Thêm route

Mở:

```
routes/api.php
```

Thêm:

```php
use App\Http\Controllers\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
```

---

# ✅ Test bằng Postman / Swagger

## Register

```
POST /api/register
```

## Login

```
POST /api/login
```

Lấy token trả về.

---

## Gọi API protected

Header:

```
Authorization: Bearer {token}
```

Gọi:

```
GET /api/me
```

---

# 🔥 Nếu 401 không authenticate

Kiểm tra:

`.env`

```env
APP_URL=http://localhost:8080
SANCTUM_STATEFUL_DOMAINS=localhost
```

Chạy lại:

```bash
php artisan config:clear
```

---

# 🎯 Kết quả cuối

Em có:

* Token-based auth
* RESTful chuẩn
* Sẵn sàng tích hợp Swagger
* Đủ điểm phần Authentication CRUDSI

---

Nếu em muốn, anh setup thêm:

* Role (admin / user)
* Refresh token
* JWT thay Sanctum
* Swagger có nút Authorize 🔐

Em đang dùng Laravel version mấy? Anh chỉnh theo đúng version cho em.
