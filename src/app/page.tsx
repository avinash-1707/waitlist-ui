"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";

const BLOCKED_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "protonmail.com",
  "mail.com",
  "zoho.com",
  "yandex.com",
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [emailError, setEmailError] = useState("");
  const [reasonError, setReasonError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const validateEmail = (value: string): boolean => {
    setEmailError("");

    if (!value) {
      setEmailError("Email is required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email");
      return false;
    }

    const domain = value.split("@")[1]?.toLowerCase();
    if (BLOCKED_DOMAINS.includes(domain)) {
      setEmailError("Business emails only.");
      return false;
    }

    return true;
  };

  const validateReason = (value: string): boolean => {
    setReasonError("");

    if (!value) {
      setReasonError("Please provide a reason");
      return false;
    }

    if (value.length < 20) {
      setReasonError(
        `Please provide at least 20 characters (${value.length}/20)`,
      );
      return false;
    }

    return true;
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (emailError) {
      validateEmail(value);
    }
  };

  const handleReasonChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setReason(value);
    if (reasonError) {
      validateReason(value);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isEmailValid = validateEmail(email);
    const isReasonValid = validateReason(reason);

    if (isEmailValid && isReasonValid) {
      setSubmitted(true);
    }
  };

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  // Card animation with custom flip effect
  const cardVariants = {
    initial: {
      opacity: 0,
      scale: 0.95,
      y: 20,
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      rotateY: 90,
      transition: {
        duration: 0.4,
        ease: "easeInOut",
      },
    },
  };

  // Success card appears with flip
  const successVariants = {
    initial: {
      opacity: 0,
      scale: 0.9,
      rotateY: -90,
    },
    animate: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  // Form elements stagger
  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  // Button hover animation
  const buttonVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 10px 30px rgba(37, 99, 235, 0.3)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  // Success icon animation
  const checkmarkVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { type: "spring", duration: 0.8, bounce: 0 },
        opacity: { duration: 0.2 },
      },
    },
  };

  return (
    <motion.main
      className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 blur-3xl"
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 rounded-full opacity-20 blur-3xl"
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div
        className="w-full max-w-md relative"
        style={{ perspective: "1000px" }}
      >
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              variants={{ cardVariants }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white rounded-2xl shadow-elegant p-8 sm:p-10 relative overflow-hidden"
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
              whileHover={{
                boxShadow:
                  "0 0 0 1px rgba(0, 0, 0, 0.02), 0 4px 8px rgba(0, 0, 0, 0.03), 0 12px 24px rgba(0, 0, 0, 0.05), 0 24px 48px rgba(0, 0, 0, 0.06)",
              }}
            >
              {/* Subtle gradient overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-linear-to-br from-blue-50/50 via-transparent to-purple-50/30 opacity-0 pointer-events-none rounded-2xl"
                animate={{ opacity: isHovering ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              <motion.h1
                className="text-2xl font-bold text-gray-900 mb-8 text-center relative z-10"
                variants={{ itemVariants }}
              >
                Internal Tools Access
              </motion.h1>

              <motion.form
                onSubmit={handleSubmit}
                className="space-y-6 relative z-10"
                noValidate
                variants={containerVariants}
              >
                <motion.div variants={{ itemVariants }}>
                  <motion.input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="Your business email"
                    className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 ${
                      emailError
                        ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    }`}
                    whileFocus={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                  <AnimatePresence>
                    {emailError && (
                      <motion.p
                        className="mt-2.5 text-sm text-red-600 flex items-center gap-1.5"
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -10, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {emailError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div variants={{ itemVariants }}>
                  <motion.textarea
                    value={reason}
                    onChange={handleReasonChange}
                    placeholder="Why do you need access?"
                    rows={4}
                    className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 resize-none ${
                      reasonError
                        ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 bg-gray-50/50 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    }`}
                    whileFocus={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                  <div className="mt-2.5 flex justify-between items-center">
                    <AnimatePresence mode="wait">
                      {reasonError ? (
                        <motion.p
                          key="error"
                          className="text-sm text-red-600 flex items-center gap-1.5"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {reasonError}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="count"
                          className="text-sm text-gray-500 font-mono"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                        >
                          <motion.span
                            animate={{
                              color:
                                reason.length >= 20 ? "#059669" : "#6b7280",
                            }}
                          >
                            {reason.length}
                          </motion.span>
                          /20 characters
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>

                <motion.div variants={{ itemVariants }}>
                  <motion.button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3.5 px-6 rounded-xl font-semibold relative overflow-hidden"
                    variants={{ buttonVariants }}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <span className="relative z-10">Request Access Token</span>
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-blue-600 via-blue-500 to-blue-600 bg-size-[200%_100%]"
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </motion.button>
                </motion.div>
              </motion.form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              variants={{ successVariants }}
              initial="initial"
              animate="animate"
              className="bg-white rounded-2xl shadow-elegant p-12 sm:p-16 text-center relative overflow-hidden"
            >
              {/* Animated background pattern */}
              <motion.div
                className="absolute inset-0 opacity-[0.03]"
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #2563eb 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              <motion.div
                className="mb-6 relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2,
                }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center relative"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(5, 150, 105, 0.4)",
                      "0 0 0 20px rgba(5, 150, 105, 0)",
                    ],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                >
                  <svg
                    className="w-10 h-10 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <motion.path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                      variants={{ checkmarkVariants }}
                      initial="hidden"
                      animate="visible"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              <motion.p
                className="text-xl text-gray-900 font-medium leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                You have been added to the queue.
              </motion.p>

              <motion.div
                className="mt-6 h-1 bg-linear-to-r from-transparent via-green-200 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
