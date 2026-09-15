import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { scrollProgress } from '../../hooks/useScrollProgress'
import {
  nebulaFragmentShader,
  nebulaVertexShader,
  starFragmentShader,
  starVertexShader,
} from './shaders'

export interface NebulaCanvasProps {
  /** lite 用于移动端或低性能设备 */
  density?: 'full' | 'lite'
  /** 系统开启「减少动效」时只渲染一帧静态画面 */
  reduced: boolean
}

const STAR_COUNT = { full: 3600, lite: 1200 } as const

export function NebulaCanvas({ density = 'full', reduced }: NebulaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      // 没有 WebGL：页面自身的 CSS 渐变兜底，不影响可读性
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 200)
    camera.position.set(0, 0, 20)

    /* ── 星云：全屏四边形 + 手写 fBm 着色器 ── */
    const nebulaGeometry = new THREE.PlaneGeometry(2, 2)
    const nebulaMaterial = new THREE.ShaderMaterial({
      vertexShader: nebulaVertexShader,
      fragmentShader: nebulaFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    })
    const nebulaMesh = new THREE.Mesh(nebulaGeometry, nebulaMaterial)
    // 顶点着色器直接输出裁剪空间坐标，必须关掉视锥剔除
    nebulaMesh.frustumCulled = false
    nebulaMesh.renderOrder = -1
    scene.add(nebulaMesh)

    /* ── 星场：Points + 自定义点大小衰减 ── */
    const count = STAR_COUNT[density]
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 58
      positions[i * 3 + 1] = (Math.random() - 0.5) * 34
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60
      scales[i] = 0.4 + Math.random() * 1.35
    }

    const starGeometry = new THREE.BufferGeometry()
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))

    const starMaterial = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: {
        uScroll: { value: 0 },
        uPixelRatio: { value: 1 },
        uColor: { value: new THREE.Color('#22d3ee') },
        uOpacity: { value: 0.92 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const stars = new THREE.Points(starGeometry, starMaterial)
    stars.frustumCulled = false
    scene.add(stars)

    /* ── 视口与设备像素比 ── */
    let dpr = 1
    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      nebulaMaterial.uniforms.uResolution.value.set(w, h)
      starMaterial.uniforms.uPixelRatio.value = dpr
    }

    /* ── 指针视差 ── */
    let pointerX = 0
    let pointerY = 0
    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1
      pointerY = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    resize()

    if (reduced) {
      // 静态一帧，之后只在尺寸变化时重绘
      nebulaMaterial.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight)
      renderer.render(scene, camera)
    }

    let raf = 0
    const clock = new THREE.Clock()
    let elapsed = 0
    const damp = (current: number, target: number, factor: number) =>
      current + (target - current) * factor

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const delta = Math.min(clock.getDelta(), 0.05)
      elapsed += delta

      const scroll = scrollProgress.current

      nebulaMaterial.uniforms.uTime.value = elapsed
      nebulaMaterial.uniforms.uScroll.value = scroll
      nebulaMaterial.uniforms.uMouse.value.set(pointerX, pointerY)
      starMaterial.uniforms.uScroll.value = scroll

      // 滚动驱动镜头向星云内部推进
      camera.position.z = damp(camera.position.z, 20 - scroll * 11, 0.06)
      camera.position.x = damp(camera.position.x, pointerX * 1.6, 0.045)
      camera.position.y = damp(camera.position.y, pointerY * 1.1, 0.045)
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      raf = requestAnimationFrame(tick)
    }

    const onResize = () => {
      resize()
      if (reduced) renderer.render(scene, camera)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)

      nebulaGeometry.dispose()
      nebulaMaterial.dispose()
      starGeometry.dispose()
      starMaterial.dispose()
      renderer.dispose()
    }
  }, [density, reduced])

  return <canvas ref={canvasRef} className="deepspace-canvas" aria-hidden="true" />
}
