# Qudsiwood - Laravel 11 / PHP 8.4 REST API & Security Architecture

Designed & Formulated by **Eng. Mohammed Shukri Ahmed Abdullah Al-Qudsi**.

---

## 1. Authentication & Security Headers

### JWT & OAuth 2.0 Flow
- `POST /api/v1/auth/register` - User registration & email verification dispatch.
- `POST /api/v1/auth/login` - Rate-limited endpoint returning Bearer JWT token.
- `POST /api/v1/auth/2fa/verify` - Two-factor authentication validation.

### Recommended HTTP Security Headers (Nginx / Laravel Middleware)
```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-XSS-Protection "1; mode=block";
add_header X-Content-Type-Options "nosniff";
add_header Content-Security-Policy "default-src 'self' https: data: 'unsafe-inline';";
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

---

## 2. Content & AI Recommendation API Endpoints

- `GET /api/v1/catalog` - Paginated movies, TV shows, anime, docs, programs list with filter parameters (`type`, `genre`, `year`, `country`).
- `GET /api/v1/catalog/{id}` - Detailed metadata, cast, stream servers, subtitle tracks, and reviews.
- `GET /api/v1/ai/recommendations` - Returns personalized content predictions based on user watch history vectors and Collaborative Filtering algorithm.
- `GET /api/v1/search/smart?q={query}` - Smart search endpoint with fuzzy string matching & phonetic soundex scoring.
