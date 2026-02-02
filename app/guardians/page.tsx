"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users,
  ArrowLeft,
  Plus,
  Trash2,
  Phone,
  MessageSquare,
  X,
  Check,
  UserPlus,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { useThadam } from "@/lib/thadam-context"

const relationships = [
  "Mother",
  "Father",
  "Spouse",
  "Sibling",
  "Friend",
  "Colleague",
  "Other",
]

export default function GuardiansPage() {
  const { guardians, addGuardian, removeGuardian } = useThadam()
  const [isAdding, setIsAdding] = useState(false)
  const [newGuardian, setNewGuardian] = useState({
    name: "",
    number: "",
    relationship: "",
  })
  const [testingId, setTestingId] = useState<string | null>(null)

  const handleAdd = () => {
    if (!newGuardian.name || !newGuardian.number || !newGuardian.relationship) return
    addGuardian(newGuardian)
    setNewGuardian({ name: "", number: "", relationship: "" })
    setIsAdding(false)
  }

  const testSOS = (id: string) => {
    setTestingId(id)
    setTimeout(() => setTestingId(null), 2000)
  }

  return (
    <main className="min-h-screen bg-background pb-28">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-40 left-0 w-[400px] h-[400px] opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(199, 160, 232, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 px-4 py-6">
        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-foreground">Guardians</h1>
            <p className="text-sm text-muted-foreground">Your trusted contacts</p>
          </div>
        </header>

        {/* Info card */}
        <motion.div
          className="glass-card rounded-2xl p-4 mb-6 border-primary/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/20 rounded-xl">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">About Guardians</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Guardians will be notified immediately when you trigger an SOS. They will receive
                your location and a distress message.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Add guardian form */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              className="glass-card rounded-2xl p-4 mb-6 border-secondary/30"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Add Guardian</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-lg"
                  onClick={() => setIsAdding(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Name</label>
                  <Input
                    value={newGuardian.name}
                    onChange={(e) => setNewGuardian((g) => ({ ...g, name: e.target.value }))}
                    placeholder="Guardian's name"
                    className="bg-muted/30 border-border/50"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Phone Number</label>
                  <Input
                    value={newGuardian.number}
                    onChange={(e) => setNewGuardian((g) => ({ ...g, number: e.target.value }))}
                    placeholder="+1 234 567 8900"
                    type="tel"
                    className="bg-muted/30 border-border/50"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Relationship</label>
                  <Select
                    value={newGuardian.relationship}
                    onValueChange={(value) => setNewGuardian((g) => ({ ...g, relationship: value }))}
                  >
                    <SelectTrigger className="bg-muted/30 border-border/50">
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      {relationships.map((rel) => (
                        <SelectItem key={rel} value={rel}>
                          {rel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleAdd}
                  disabled={!newGuardian.name || !newGuardian.number || !newGuardian.relationship}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Add Guardian
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add button */}
        {!isAdding && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
            <Button
              onClick={() => setIsAdding(true)}
              className="w-full h-12 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Guardian
            </Button>
          </motion.div>
        )}

        {/* Guardians list */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-foreground">
            Your Guardians ({guardians.length})
          </h2>

          {guardians.length === 0 ? (
            <motion.div
              className="glass-card rounded-2xl p-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <UserPlus className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No guardians added yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Add trusted contacts to notify in emergencies
              </p>
            </motion.div>
          ) : (
            guardians.map((guardian, index) => (
              <motion.div
                key={guardian.id}
                className={`glass-card rounded-2xl p-4 ${
                  testingId === guardian.id ? "border-primary" : "border-primary/20"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{
                  boxShadow:
                    testingId === guardian.id ? "0 0 20px rgba(199, 160, 232, 0.4)" : undefined,
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-lg font-bold">
                      {guardian.name.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{guardian.name}</h3>
                    <p className="text-sm text-muted-foreground">{guardian.relationship}</p>
                    <p className="text-xs text-muted-foreground font-mono mt-1">{guardian.number}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-lg text-destructive hover:bg-destructive/20"
                      onClick={() => removeGuardian(guardian.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-border/30">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => testSOS(guardian.id)}
                  >
                    {testingId === guardian.id ? (
                      <>
                        <Check className="w-4 h-4 mr-1 text-primary" />
                        Test Sent!
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Test SOS
                      </>
                    )}
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 text-xs">
                    <Phone className="w-4 h-4 mr-1" />
                    Call Now
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </section>
      </div>

      <BottomNav />
    </main>
  )
}
