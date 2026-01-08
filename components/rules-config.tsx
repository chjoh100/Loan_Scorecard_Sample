"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Pencil, History } from "lucide-react"
import { mockScoringCriteria } from "@/lib/mock-data"
import type { ScoringCriteria, LoanType } from "@/lib/types"

export function RulesConfig() {
  const [criteria, setCriteria] = useState<ScoringCriteria[]>(mockScoringCriteria)
  const [editingCriteria, setEditingCriteria] = useState<ScoringCriteria | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleToggle = (id: string) => {
    setCriteria((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)))
  }

  const handleEdit = (criterion: ScoringCriteria) => {
    setEditingCriteria({ ...criterion })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingCriteria) {
      setCriteria((prev) => prev.map((c) => (c.id === editingCriteria.id ? editingCriteria : c)))
    }
    setIsDialogOpen(false)
    setEditingCriteria(null)
  }

  const loanTypeLabels: Record<LoanType | "both", string> = {
    installment: "Installment",
    title: "Title",
    both: "Both",
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Underwriting Rules Configuration</CardTitle>
            <CardDescription>
              Configure scoring criteria, weights, and flag rules. Changes apply to new applications only.
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <History className="h-4 w-4 mr-2" />
              Version History
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() =>
                    setEditingCriteria({
                      id: `criteria-${Date.now()}`,
                      name: "",
                      category: "",
                      weight: 10,
                      thresholds: { excellent: 0, good: 0, fair: 0, poor: 0 },
                      flagRules: { yellowFlag: null, redFlag: null },
                      loanType: "both",
                      isActive: true,
                    })
                  }
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Criteria
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingCriteria?.name ? "Edit Criteria" : "Add New Criteria"}</DialogTitle>
                </DialogHeader>
                {editingCriteria && (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Criteria Name</Label>
                        <Input
                          value={editingCriteria.name}
                          onChange={(e) => setEditingCriteria({ ...editingCriteria, name: e.target.value })}
                          placeholder="e.g., Credit Score"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Input
                          value={editingCriteria.category}
                          onChange={(e) => setEditingCriteria({ ...editingCriteria, category: e.target.value })}
                          placeholder="e.g., Credit History"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Weight (%)</Label>
                        <Input
                          type="number"
                          value={editingCriteria.weight}
                          onChange={(e) =>
                            setEditingCriteria({
                              ...editingCriteria,
                              weight: Number.parseInt(e.target.value) || 0,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Applies To</Label>
                        <Select
                          value={editingCriteria.loanType}
                          onValueChange={(v) =>
                            setEditingCriteria({
                              ...editingCriteria,
                              loanType: v as LoanType | "both",
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="both">Both Loan Types</SelectItem>
                            <SelectItem value="installment">Installment Only</SelectItem>
                            <SelectItem value="title">Title Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Thresholds</Label>
                      <div className="grid grid-cols-4 gap-2">
                        <div>
                          <Label className="text-xs text-muted-foreground">Excellent</Label>
                          <Input
                            type="number"
                            value={editingCriteria.thresholds.excellent}
                            onChange={(e) =>
                              setEditingCriteria({
                                ...editingCriteria,
                                thresholds: {
                                  ...editingCriteria.thresholds,
                                  excellent: Number.parseInt(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Good</Label>
                          <Input
                            type="number"
                            value={editingCriteria.thresholds.good}
                            onChange={(e) =>
                              setEditingCriteria({
                                ...editingCriteria,
                                thresholds: {
                                  ...editingCriteria.thresholds,
                                  good: Number.parseInt(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Fair</Label>
                          <Input
                            type="number"
                            value={editingCriteria.thresholds.fair}
                            onChange={(e) =>
                              setEditingCriteria({
                                ...editingCriteria,
                                thresholds: {
                                  ...editingCriteria.thresholds,
                                  fair: Number.parseInt(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Poor</Label>
                          <Input
                            type="number"
                            value={editingCriteria.thresholds.poor}
                            onChange={(e) =>
                              setEditingCriteria({
                                ...editingCriteria,
                                thresholds: {
                                  ...editingCriteria.thresholds,
                                  poor: Number.parseInt(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Yellow Flag Rule</Label>
                        <Input
                          value={editingCriteria.flagRules.yellowFlag || ""}
                          onChange={(e) =>
                            setEditingCriteria({
                              ...editingCriteria,
                              flagRules: {
                                ...editingCriteria.flagRules,
                                yellowFlag: e.target.value || null,
                              },
                            })
                          }
                          placeholder="e.g., Score below 620"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Red Flag Rule</Label>
                        <Input
                          value={editingCriteria.flagRules.redFlag || ""}
                          onChange={(e) =>
                            setEditingCriteria({
                              ...editingCriteria,
                              flagRules: {
                                ...editingCriteria.flagRules,
                                redFlag: e.target.value || null,
                              },
                            })
                          }
                          placeholder="e.g., Score below 580"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleSave}>Save Changes</Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Active</TableHead>
                  <TableHead>Criteria</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-center">Weight</TableHead>
                  <TableHead>Applies To</TableHead>
                  <TableHead>Yellow Flag</TableHead>
                  <TableHead>Red Flag</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {criteria.map((c) => (
                  <TableRow key={c.id} className={!c.isActive ? "opacity-50" : ""}>
                    <TableCell>
                      <Switch checked={c.isActive} onCheckedChange={() => handleToggle(c.id)} />
                    </TableCell>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell className="text-muted-foreground">{c.category}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{c.weight}%</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{loanTypeLabels[c.loanType]}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-warning-foreground">{c.flagRules.yellowFlag || "—"}</TableCell>
                    <TableCell className="text-sm text-destructive">{c.flagRules.redFlag || "—"}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(c)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
