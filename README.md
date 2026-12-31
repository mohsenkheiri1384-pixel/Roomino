# اجاره موقت خانه

Django REST Framework و React + Tailwind CSS.

## امکانات

- جستجوی خانه بر اساس استان، شهر و محله
- ورود به عنوان مهمان و میزبان با JWT (Access + Refresh Token)
- ثبت آگهی با حداقل ۲ تصویر
- سیستم رزرو و محاسبه خودکار کمیسیون ۵٪
- سیستم امتیازدهی (۱ تا ۵ ستاره) با مهلت ۲۴ ساعته پس از پایان قرارداد
- داشبورد کاربری و تاریخچه فعالیت‌ها
- رابط کاربری کاملاً راست‌چین (RTL) و ریسپانسیو

## تکنولوژی‌ها

- **Backend:** Django, Django REST Framework, SimpleJWT, SQLite
- **Frontend:** React, Vite, Tailwind CSS, Axios, React Router

## راه‌اندازی پروژه

### بک اند

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # ویندوز
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

###  فرانت اند
cd frontend
npm install
npm run dev
```
