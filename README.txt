জনসেবা — ৪নং উত্তর জয়নগর ইউনিয়ন

এটি একটি প্রাথমিক, বাংলা ভাষার Progressive Web App (PWA) ফ্রন্টএন্ড প্রোটোটাইপ।

যা আছে:
- ১–৯ নম্বর ওয়ার্ড নির্বাচন
- ভোটকেন্দ্রের তথ্য দেখানোর placeholder
- মোবাইল/ডেস্কটপ responsive layout
- সমর্থিত ব্রাউজারে PWA install prompt
- Service Worker cache

যা নেই:
- প্রকৃত ভোটকেন্দ্রের তথ্য
- সার্ভারভিত্তিক লগইন/পাসওয়ার্ড
- অনলাইন ডেটাবেজ বা বহু-ব্যবহারকারী অ্যাডমিন প্যানেল
- ব্যক্তিগত ভোটার তথ্য অনুসন্ধান বা সংরক্ষণ

গুরুত্বপূর্ণ: নিরাপদ লগইন বা প্রশাসনিক নিয়ন্ত্রণের জন্য backend, database, HTTPS, password hashing, role-based access control এবং audit logging প্রয়োজন। এই static demo-তে কোনো password বসিয়ে নিরাপদ বলে ধরে নেওয়া যাবে না।

চালানোর নিয়ম:
1. ZIP extract করুন।
2. ফাইলগুলো HTTPS-সমর্থিত hosting-এ প্রকাশ করুন (PWA install-এর জন্য localhost বা HTTPS দরকার)।
3. index.html খুলে পরীক্ষা করুন। শুধু ফাইল ম্যানেজার থেকে file:// দিয়ে খুললে service worker/install সুবিধা কাজ নাও করতে পারে।
