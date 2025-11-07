import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NavBar from '../NavBar.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: { template: '<div>Home</div>' } },
    { path: '/services', component: { template: '<div>Services</div>' } },
  ],
})

describe('NavBar', () => {
  it('renders correctly', () => {
    const wrapper = mount(NavBar, {
      global: {
        plugins: [router],
      },
    })
    expect(wrapper.text()).toContain('流星科技')
  })
})

