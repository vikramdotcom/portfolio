"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Code2, Download, MapPin, Sparkles } from "lucide-react"
import { site, socials } from "@/content/site"
import { icons } from "@/lib/icons"
import { Button } from "@/components/ui/button"

const roles = site.heroRoles
const heroSocials = socials.filter((social) => social.featured)

/** Brand hover colors, keyed by social network name. */
const socialHover: Record<string, string> = {
  Twitter: "hover:bg-blue-500",
  GitHub: "hover:bg-gray-700",
  LinkedIn: "hover:bg-blue-600",
  Facebook: "hover:bg-blue-600",
}

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [reduceMotion])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-900 px-4 pt-16 text-white sm:px-6 lg:px-8"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {/* Floating Orbs */}
        <motion.div
          className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-purple-600/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-600/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="container z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            className="order-2 space-y-8 text-center lg:order-1 lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Badge */}
            {site.availability.available && (
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center rounded-full border border-green-600/30 bg-green-600/20 px-4 py-2 text-sm font-medium text-green-300"
              >
                <span className="mr-2 h-2 w-2 rounded-full bg-green-400 motion-safe:animate-pulse" aria-hidden="true" />
                {site.availability.label}
              </motion.div>
            )}

            {/* Main Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
                <span className="block py-2 text-gray-300">Hello My Name is</span>
                <span className="block bg-gradient-to-r from-purple-400 via-purple-600 to-purple-800 bg-clip-text text-transparent">
                  {site.name}
                </span>
              </h1>

              {/* Animated Role */}
              <div className="flex h-12 items-center justify-center lg:justify-start">
                <motion.p
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl font-semibold text-purple-300 sm:text-2xl md:text-3xl"
                >
                  {roles[currentRole]}
                </motion.p>
              </div>
            </motion.div>

            {/* Social Media */}
            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
                Follow me on your fav social media
              </p>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                {heroSocials.map((social) => {
                  const IconComponent = icons[social.icon]
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm transition-all duration-300 hover:scale-105 ${socialHover[social.name] ?? "hover:bg-zinc-700"} group hover:text-white`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <IconComponent className="h-4 w-4 motion-safe:group-hover:animate-bounce" aria-hidden="true" />
                      <span className="text-gray-300 group-hover:text-white">{social.name}</span>
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button
                asChild
                className="group w-full rounded-full bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-purple-700 hover:shadow-purple-600/25 sm:w-auto"
              >
                <a href={site.resume} target="_blank" rel="noopener noreferrer" download>
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="group w-full rounded-full border-2 border-purple-600 bg-transparent px-8 py-4 text-lg font-semibold text-purple-400 transition-all duration-300 hover:scale-105 hover:bg-purple-600 hover:text-white sm:w-auto"
              >
                <a href="#projects">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="relative order-1 lg:order-2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Profile Image */}
            <motion.div
              variants={itemVariants}
              className="relative mx-auto h-80 w-80 sm:h-96 sm:w-96 lg:h-[450px] lg:w-[450px]"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/20 to-purple-800/20 blur-2xl"></div>
              <div className="relative mt-16 h-full w-full overflow-hidden rounded-full border-4 border-purple-600/30 shadow-2xl sm:mt-0">
                <Image src={site.image} alt={`${site.name} - ${site.role}`} fill className="object-cover" priority />
              </div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div variants={itemVariants} className="absolute -right-4 -top-4 sm:-right-6 sm:-top-6">
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-purple-600 shadow-lg sm:h-28 sm:w-28">
                  <div className="text-center">
                    <div className="text-xs font-bold leading-tight text-white sm:text-sm">
                      EXPERT
                      <br />
                      DEVELOPER
                    </div>
                  </div>
                </div>
                <div
                  className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-purple-400"
                  style={{ animationDuration: "10s" }}
                ></div>
              </div>
            </motion.div>

            {/* Description Card */}
            <motion.div
              variants={itemVariants}
              className="absolute -bottom-8 -left-4 hidden max-w-sm rounded-2xl border border-zinc-700 bg-zinc-800/90 p-6 shadow-xl backdrop-blur-sm sm:-bottom-12 sm:-left-8 sm:block"
            >
              <p className="mb-4 text-sm leading-relaxed text-gray-300">{site.heroIntro}</p>
              <Button
                asChild
                className="rounded-full bg-purple-600 px-6 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-purple-700"
              >
                <a href="#contact">Start a Project</a>
              </Button>
            </motion.div>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-zinc-800/80 px-3 py-2 text-sm text-gray-300 backdrop-blur-sm"
            >
              <MapPin className="h-4 w-4 text-purple-400" />
              Open to Remote Work
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute left-10 top-20 text-purple-600/20"
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        <Code2 size={40} />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-10 text-purple-600/20"
        animate={{
          rotate: -360,
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        <Sparkles size={30} />
      </motion.div>
    </section>
  )
}

export default HeroSection
