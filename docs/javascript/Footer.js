const footer = document.getElementById("footer");
footer.innerHTML = `
<footer class="bg-white border-t border-slate-200">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <a href="./index.html" class="inline-flex items-center gap-3">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
            <i class="fa-solid fa-wind"></i>
          </span>
          <div class="leading-tight">
            <p class="text-lg font-bold text-slate-900">ClearAir Pro</p>
            <p class="text-sm text-slate-600">Air Duct Cleaning Specialists</p>
          </div>
        </a>

        <p class="mt-4 text-sm leading-relaxed text-slate-600">
          Premium, home-friendly air duct cleaning designed to improve comfort and help reduce dust buildup—delivered by
          a friendly local team.
        </p>

        <div class="mt-6 flex flex-wrap gap-2">
          <a href="tel:2627039700"
            class="inline-flex md:w-auto w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white pr-6 pl-1 py-1 text-sm font-bold text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/30">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
              <i class="fa-solid fa-phone"></i>
            </span>
            Call 123 456 7891
          </a>

          <a href="./contact.html"
            class="inline-flex md:w-auto w-full items-center justify-center gap-2 rounded-xl bg-[#41A5F5] pr-6 pl-1 py-1 text-sm font-bold text-white shadow-sm transition hover:bg-[#2e93df] focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/40">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
              <i class="fa-solid fa-paper-plane"></i>
            </span>
            Request a Quote
          </a>
        </div>

        <div class="mt-6 flex items-center gap-2">
          <a href="#" aria-label="Facebook"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/30">
            <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Instagram"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/30">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" aria-label="YouTube"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/30">
            <i class="fa-brands fa-youtube"></i>
          </a>
          <a href="#" aria-label="X"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/30">
            <i class="fa-brands fa-x-twitter"></i>
          </a>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p class="text-sm font-bold text-slate-900">Services</p>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="./air-duct-cleaning.html" class="text-slate-600 hover:text-slate-900 transition">
                  Air Duct Cleaning
                </a>
              </li>
              <li>
                <a href="./contact.html" class="text-slate-600 hover:text-slate-900 transition">
                  Dryer Vent Cleaning
                </a>
              </li>
              <li>
                <a href="./faq.html" class="text-slate-600 hover:text-slate-900 transition">
                  Maintenance Tips
                </a>
              </li>
              <li>
                <a href="./contact.html" class="text-slate-600 hover:text-slate-900 transition">
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-sm font-bold text-slate-900">Company</p>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="./about.html" class="text-slate-600 hover:text-slate-900 transition">About</a>
              </li>
              <li>
                <a href="./faq.html" class="text-slate-600 hover:text-slate-900 transition">FAQs</a>
              </li>
              <li>
                <a href="./contact.html" class="text-slate-600 hover:text-slate-900 transition">Contact</a>
              </li>
              <li>
                <a href="./contact.html" class="text-slate-600 hover:text-slate-900 transition">Service Areas</a>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-sm font-bold text-slate-900">Contact</p>
            <div class="mt-4 space-y-3 text-sm text-slate-600">
              <div class="flex items-start gap-3">
                <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
                  <i class="fa-solid fa-location-dot"></i>
                </span>
                <div>
                  <p class="font-semibold text-slate-900">Address</p>
                  <p>123 Main Street, Your City, ST 00000</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
                  <i class="fa-solid fa-envelope"></i>
                </span>
                <div>
                  <p class="font-semibold text-slate-900">Email</p>
                  <p>hello@clearairpro.com</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
                  <i class="fa-solid fa-phone"></i>
                </span>
                <div>
                  <p class="font-semibold text-slate-900">Phone</p>
                  <p>123 456 7891</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A5F5]/10 text-[#41A5F5]">
                  <i class="fa-solid fa-clock"></i>
                </span>
                <div>
                  <p class="font-semibold text-slate-900">Hours</p>
                  <p>Mon–Sat: 8:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p class="text-sm font-bold text-slate-900">Get updates</p>
              <p class="mt-1 text-sm text-slate-600">Tips, seasonal reminders, and special offers.</p>
            </div>

            <form class="w-full max-w-xl">
              <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input type="text" placeholder="Full Name"
                  class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#41A5F5]/25" />
                <input type="email" placeholder="Email Address"
                  class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#41A5F5]/25" />
                <button type="button"
                  class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#41A5F5] pr-6 pl-1 py-1 text-sm font-bold text-white shadow-sm transition hover:bg-[#2e93df] focus:outline-none focus:ring-2 focus:ring-[#41A5F5]/40">
                  <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <i class="fa-solid fa-arrow-right"></i>
                  </span>
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-10 pt-8 border-t border-slate-200">
      <div class="flex flex-col gap-4 sm:flex-row items-center sm:justify-between justify-center">
        <p class="text-sm text-slate-600">
          © <span id="year"></span> ClearAir Pro. All rights reserved.
        </p>

        <div class="flex flex-wrap gap-4 text-sm">
          <a href="./faq.html" class="text-slate-600 hover:text-slate-900 transition">FAQs</a>
        </div>
      </div>
    </div>
  </div>

  <script>
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</footer>

`;
