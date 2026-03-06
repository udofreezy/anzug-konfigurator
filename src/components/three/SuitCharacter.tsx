import React, { useEffect, useMemo, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { useConfigStore } from '../../store/useConfigStore'
import { useFabricMaterialWithPattern } from '../../materials/FabricMaterial'
import {
  detectModelProfile,
  deformGeometry,
  type MeasurementValues,
  type ModelProfile,
} from '../../utils/meshDeform'

// ---- Mesh classification by material/mesh name ----
const BUTTON_KEYWORDS = ['button', 'blinn', 'buckle', 'nknk']
const FABRIC_KEYWORDS = ['uniform', 'fabric', 'cloth', 'suit']
const SHIRT_KEYWORDS = ['shirt', 'hemd']
const SHOE_KEYWORDS = ['shoe', 'feet', 'foot']
const SKIN_KEYWORDS = ['skin', 'head', 'face']

type SuitPart = 'fabric' | 'button' | 'shirt' | 'shoes' | 'skin' | 'unknown'

function classifyMesh(meshName: string, materialName: string): SuitPart {
  const n = meshName.toLowerCase()
  const m = materialName.toLowerCase()
  for (const kw of BUTTON_KEYWORDS) if (m.includes(kw)) return 'button'
  for (const kw of FABRIC_KEYWORDS) if (m.includes(kw)) return 'fabric'
  for (const kw of SHIRT_KEYWORDS) if (m.includes(kw) || n.includes(kw)) return 'shirt'
  for (const kw of SHOE_KEYWORDS) if (m.includes(kw) || n.includes(kw)) return 'shoes'
  for (const kw of SKIN_KEYWORDS) if (m.includes(kw) || n.includes(kw)) return 'skin'
  if (n.includes('body') || n.includes('legs')) return 'fabric'
  if (n.includes('feet')) return 'shoes'
  if (n.includes('head')) return 'skin'
  return 'unknown'
}

export const SuitCharacter = React.memo(function SuitCharacter() {
  const { scene, animations } = useGLTF('/suit.glb')
  const groupRef = useRef<THREE.Group>(null!)

  const clone = useMemo(() => {
    try { return cloneSkeleton(scene) } catch { return scene.clone(true) }
  }, [scene])

  const { actions } = useAnimations(animations, groupRef)
  const fabricMaterial = useFabricMaterialWithPattern()

  const buttonMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1a1a1a'), roughness: 0.3, metalness: 0.7,
  }), [])

  const shirtMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f0ece4'), roughness: 0.6,
    sheen: 0.3, sheenRoughness: 0.5, sheenColor: new THREE.Color('#f0ece4'),
    side: THREE.DoubleSide,
  }), [])

  const skinMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#c8956c'), roughness: 0.7,
  }), [])

  const shoeMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1a1a1a'), roughness: 0.35, clearcoat: 0.3, clearcoatRoughness: 0.3,
  }), [])

  // Deformation data: stores original positions + profile
  const deformData = useRef<{
    meshes: Array<{ geometry: THREE.BufferGeometry; original: Float32Array }>
    profile: ModelProfile
  } | null>(null)

  // Smooth lerp targets for measurements
  const currentMeasurements = useRef<MeasurementValues>({
    chest: 100, waist: 84, hip: 98, shoulders: 46,
    trouserLength: 105, backLength: 74, sleeveLength: 64, inseam: 81,
  })

  // 1) Auto-scale, position, assign materials, and prepare deformation data
  useEffect(() => {
    // Auto-detect scale
    const box = new THREE.Box3().setFromObject(clone)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)

    let scaleFactor = 1
    if (maxDim > 500) scaleFactor = 0.001
    else if (maxDim > 50) scaleFactor = 0.01
    else if (maxDim > 5) scaleFactor = 0.1

    if (scaleFactor !== 1) {
      clone.scale.multiplyScalar(scaleFactor)
      clone.updateMatrixWorld(true)
    }

    // Center and ground the model
    const scaledBox = new THREE.Box3().setFromObject(clone)
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3())
    clone.position.x -= scaledCenter.x
    clone.position.z -= scaledCenter.z
    clone.position.y -= scaledBox.min.y

    // Collect all meshes and prepare deformation data
    const deformMeshes: Array<{ geometry: THREE.BufferGeometry; original: Float32Array }> = []
    const allGeometries: THREE.BufferGeometry[] = []

    clone.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return
      const mesh = child as THREE.Mesh
      const name = mesh.name || mesh.parent?.name || ''
      const matName = (mesh.material as THREE.Material)?.name || ''
      const part = classifyMesh(name, matName)

      // Clone geometry so we can deform independently
      mesh.geometry = mesh.geometry.clone()

      switch (part) {
        case 'fabric': case 'unknown': mesh.material = fabricMaterial; break
        case 'button': mesh.material = buttonMaterial; break
        case 'shirt': mesh.material = shirtMaterial; break
        case 'shoes': mesh.material = shoeMaterial; break
        case 'skin': mesh.material = skinMaterial; break
      }
      mesh.castShadow = true
      mesh.receiveShadow = true

      // Deform ALL meshes so buttons/details track with the fabric
      const posAttr = mesh.geometry.attributes.position
      const original = new Float32Array(posAttr.array as Float32Array)
      deformMeshes.push({ geometry: mesh.geometry, original })
      allGeometries.push(mesh.geometry)
    })

    // Detect the model's height profile from unscaled geometries
    const profile = detectModelProfile(allGeometries)
    deformData.current = { meshes: deformMeshes, profile }

    console.log('[SuitCharacter] Scale:', scaleFactor,
      'Deformable meshes:', deformMeshes.length,
      'HeightAxis:', profile.heightAxis,
      'Range:', profile.minHeight.toFixed(0), '-', profile.maxHeight.toFixed(0))
  }, [clone, fabricMaterial, buttonMaterial, shirtMaterial, skinMaterial, shoeMaterial])

  // 2) Smooth deformation on every frame
  useFrame(() => {
    if (!deformData.current) return

    const store = useConfigStore.getState()
    const target: MeasurementValues = {
      chest: store.chest,
      waist: store.waist,
      hip: store.hip,
      shoulders: store.shoulders,
      trouserLength: store.trouserLength,
      backLength: store.backLength,
      sleeveLength: store.sleeveLength,
      inseam: store.inseam,
    }

    // Smooth lerp toward target measurements
    const cur = currentMeasurements.current
    const lerpSpeed = 0.12
    let changed = false
    for (const key of Object.keys(target) as (keyof MeasurementValues)[]) {
      const diff = target[key] - cur[key]
      if (Math.abs(diff) > 0.01) {
        cur[key] += diff * lerpSpeed
        changed = true
      }
    }

    if (!changed) return

    // Apply deformation to all fabric meshes
    const { meshes, profile } = deformData.current
    for (const { geometry, original } of meshes) {
      deformGeometry(geometry, original, cur, profile)
    }
  })

  // 3) Play idle animation if available
  useEffect(() => {
    const names = Object.keys(actions)
    if (names.length === 0) return
    const animName =
      names.find((n) => n.toLowerCase().includes('idle_neutral')) ||
      names.find((n) => n.toLowerCase().includes('idle')) ||
      names.find((n) => n.toLowerCase().includes('stand'))
    if (animName && actions[animName]) {
      actions[animName]!.reset().fadeIn(0.5).play()
    }
    return () => {
      if (animName && actions[animName]) actions[animName]!.fadeOut(0.3)
    }
  }, [actions])

  // Cleanup
  useEffect(() => {
    return () => {
      buttonMaterial.dispose()
      shirtMaterial.dispose()
      skinMaterial.dispose()
      shoeMaterial.dispose()
    }
  }, [buttonMaterial, shirtMaterial, skinMaterial, shoeMaterial])

  return <primitive ref={groupRef} object={clone} />
})

useGLTF.preload('/suit.glb')
